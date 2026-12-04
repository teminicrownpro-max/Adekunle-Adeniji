"""Turn the raw CFPB complaint-API responses into the figures the deck uses.

Usage: python3 -I build_data.py <dir with API json> <fam.py> <out figures.json>
Every number on the slides comes from figures.json, so each one traces back to
an API response pulled on 4 December 2026.
"""
import json
import sys

src, fam_path, out = sys.argv[1], sys.argv[2], sys.argv[3]
ns = {}
exec(open(fam_path).read(), ns)
FAM = ns["FAM"]


def load(name):
    return json.load(open(f"{src}/{name}.json"))


def total(d):
    return d["hits"]["total"]["value"]


def agg(d, key):
    a = d["aggregations"][key]
    a = a.get(key, a)
    return {b["key"]: b["doc_count"] for b in a["buckets"]}


def pct(n, d):
    return round(100 * n / d, 4)


BUREAUS = {
    "Equifax": "EQUIFAX, INC.",
    "TransUnion": "TRANSUNION INTERMEDIATE HOLDINGS, INC.",
    "Experian": "Experian Information Solutions Inc.",
}
MON, NONMON, EXPL = (
    "Closed with monetary relief",
    "Closed with non-monetary relief",
    "Closed with explanation",
)

F = {"pulled": "2026-12-04"}

# --- all time -------------------------------------------------------------
d = json.load(open(f"{src}/../api0.json"))
F["all_time_total"] = total(d)
F["product_labels"] = len(agg(d, "product"))

# --- yearly volume by product family ---------------------------------------
years = list(range(2012, 2027))
vol = []
for y in years:
    d = load(f"year_{y}")
    fam = {}
    for k, v in agg(d, "product").items():
        fam[FAM[k]] = fam.get(FAM[k], 0) + v
    co = agg(d, "company")
    t = agg(d, "timely")
    cr = agg(d, "company_response")
    tot = total(d)
    vol.append({
        "year": y,
        "total": tot,
        "credit_reporting": fam.get("Credit reporting", 0),
        "other": tot - fam.get("Credit reporting", 0),
        "families": fam,
        "big3": sum(co.get(v, 0) for v in BUREAUS.values()),
        "timely_pct": pct(t.get("Yes", 0), tot),
        "monetary_pct": pct(cr.get(MON, 0), tot),
        "nonmonetary_pct": pct(cr.get(NONMON, 0), tot),
        "in_progress": cr.get("In progress", 0),
    })
F["yearly"] = vol

# --- monetary relief outside credit reporting, 2012-2025 --------------------
ncr = []
for y in range(2012, 2026):
    d = load(f"ncr{y}")
    tot = total(d)
    cr = agg(d, "company_response")
    t = agg(d, "timely")
    ncr.append({
        "year": y,
        "total": tot,
        "monetary_pct": pct(cr.get(MON, 0), tot),
        "nonmonetary_pct": pct(cr.get(NONMON, 0), tot),
        "timely_pct": pct(t.get("Yes", 0), tot),
    })
F["non_credit_reporting"] = ncr

# --- 2025 by product family ---------------------------------------------------
fam_files = {
    "Credit reporting": "fam_Credit_reporting",
    "Debt collection": "fam_Debt_collection",
    "Credit & prepaid cards": "fam_Credit_and_prepaid_cards",
    "Bank accounts": "fam_Bank_accounts",
    "Money transfer & crypto": "fam_Money_transfer_and_crypto",
    "Vehicle & personal loans": "fam_Vehicle_and_personal_loans",
    "Mortgage": "fam_Mortgage",
    "Student loans": "fam_Student_loans",
}
fams = {}
for name, fn in fam_files.items():
    d = load(fn)
    tot = total(d)
    cr = agg(d, "company_response")
    t = agg(d, "timely")
    iss = sorted(agg(d, "issue").items(), key=lambda x: -x[1])
    co = sorted(agg(d, "company").items(), key=lambda x: -x[1])
    fams[name] = {
        "total": tot,
        "monetary_pct": pct(cr.get(MON, 0), tot),
        "nonmonetary_pct": pct(cr.get(NONMON, 0), tot),
        "explanation_pct": pct(cr.get(EXPL, 0), tot),
        "untimely_response_pct": pct(cr.get("Untimely response", 0), tot),
        "timely_yes_pct": pct(t.get("Yes", 0), tot),
        "timely_no_pct": pct(t.get("No", 0), tot),
        "top_issues": [[k, v, pct(v, tot)] for k, v in iss[:5]],
        "top_companies": [[k, v, pct(v, tot)] for k, v in co[:5]],
        "companies": len(co),
    }
F["families_2025"] = fams

# growth 2019 -> 2025 by family
y19 = next(v for v in vol if v["year"] == 2019)["families"]
y25 = next(v for v in vol if v["year"] == 2025)["families"]
F["growth_2019_2025"] = {
    k: {"y2019": y19.get(k, 0), "y2025": y25.get(k, 0),
        "multiple": round(y25.get(k, 0) / y19[k], 2)}
    for k in y19 if k not in ("Other",) and y19.get(k)
}

# --- bureaus -----------------------------------------------------------------
bur = {}
for short, full in BUREAUS.items():
    tag = full.split()[0].strip(",")
    rows = []
    for y in (2022, 2023, 2024, 2025):
        d = load(f"co{y}_{tag}" if y != 2025 else f"co_{tag}")
        tot = total(d)
        cr = agg(d, "company_response")
        row = {"year": y, "total": tot,
               "nonmonetary_pct": pct(cr.get(NONMON, 0), tot),
               "explanation_pct": pct(cr.get(EXPL, 0), tot),
               "monetary_pct": pct(cr.get(MON, 0), tot)}
        if y == 2025:
            iss = agg(d, "issue")
            row["issues"] = {k: pct(iss.get(k, 0), tot) for k in (
                "Incorrect information on your report",
                "Improper use of your report",
                "Problem with a company's investigation into an existing problem")}
        rows.append(row)
    bur[short] = rows
F["bureaus"] = bur

# credit-reporting company shares, 2025
cr25 = fams["Credit reporting"]
d = load("fam_Credit_reporting")
co = agg(d, "company")
F["cr_2025_company_share"] = {s: pct(co[f], cr25["total"]) for s, f in BUREAUS.items()}
F["cr_2025_other_companies"] = len(co) - 3

# student loans timeliness 2019 / 2024 / 2025
sl = {}
for y, fn in ((2019, "sl2019"), (2024, "sl2024"), (2025, "fam_Student_loans")):
    d = load(fn)
    tot = total(d)
    t = agg(d, "timely")
    sl[y] = {"total": tot, "timely_pct": pct(t.get("Yes", 0), tot),
             "not_timely_pct": pct(t.get("No", 0), tot)}
F["student_loans_timely"] = sl

# product label -> family, with the years each label appears
seen = {}
for y in years:
    for k in agg(load(f"year_{y}"), "product"):
        seen.setdefault(k, []).append(y)
F["product_map"] = [
    {"label": k, "family": FAM[k],
     "years": f"{min(v)}–{max(v)}" if min(v) != max(v) else str(v[0])}
    for k, v in sorted(seen.items(), key=lambda kv: (FAM[kv[0]], min(kv[1])))
]

json.dump(F, open(out, "w"), indent=1)
print("wrote", out)
