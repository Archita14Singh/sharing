import os
import csv

def generate_csv_invoices(path):
    rows = [
        ["Invoice_Number", "Invoice_Date", "Due_Date", "Vendor_ID", "Vendor_Name", "Tax_ID", "Purchase_Order_Ref", "Description", "Gross_Amount", "Tax_Amount", "Net_Amount", "Approval_Status", "Payment_Terms"],
        ["INV-2024-1001", "2024-10-01", "2024-10-31", "VND-4011", "Apex Office Supplies", "TX-8829104", "PO-99210", "Quarterly bulk stationery & printer cartridges", "4,250.00", "340.00", "3,910.00", "Approved", "Net 30"],
        ["INV-2024-1002", "2024-10-02", "2024-11-01", "VND-2094", "Datacore Systems Inc", "TX-1049283", "PO-99214", "Cloud server hosting monthly retainer", "18,500.00", "0.00", "18,500.00", "Approved", "Net 30"],
        ["INV-2024-1003", "2024-10-03", "2024-11-02", "VND-8831", "Summit Logistics LLC", "TX-7749201", "PO-99220", "Inter-warehouse transit & pallet freight", "7,820.00", "625.60", "7,194.40", "Approved", "Net 30"],
        ["INV-2024-1004", "2024-10-04", "2024-11-03", "VND-3392", "Crestview Facilities Mgmt", "TX-9938210", "PO-99228", "HVAC quarterly maintenance & filter change", "12,400.00", "992.00", "11,408.00", "Approved", "Net 30"],
        # Anomaly 1: Missing Tax_ID and Missing PO Reference on large amount
        ["INV-2024-1005", "2024-10-05", "2024-10-20", "VND-9912", "Omega Strategic Advisors", "", "", "Executive leadership coaching retainer", "28,500.00", "0.00", "28,500.00", "Pending", "Net 15"],
        ["INV-2024-1006", "2024-10-06", "2024-11-05", "VND-1044", "Pinnacle Legal Partners", "TX-4491029", "PO-99245", "Contract dispute resolution advisory", "16,750.00", "0.00", "16,750.00", "Approved", "Net 30"],
        ["INV-2024-1007", "2024-10-08", "2024-11-07", "VND-5521", "Harbor IT Hardware", "TX-6629104", "PO-99252", "15x Dell Latitude Laptops replacement", "24,900.00", "1,992.00", "22,908.00", "Approved", "Net 30"],
        # Anomaly 2: Duplicate Invoice Number (First instance)
        ["INV-2024-1042", "2024-10-10", "2024-11-09", "VND-7714", "Skyline Telecom Network", "TX-3391028", "PO-99260", "VoIP SIP trunking & global conference bridges", "9,850.00", "788.00", "9,062.00", "Approved", "Net 30"],
        ["INV-2024-1009", "2024-10-11", "2024-11-10", "VND-6612", "Beacon Security Guards", "TX-5519203", "PO-99267", "On-site security staffing Plant 1 & 2", "14,300.00", "1,144.00", "13,156.00", "Approved", "Net 30"],
        ["INV-2024-1010", "2024-10-12", "2024-11-11", "VND-2094", "Datacore Systems Inc", "TX-1049283", "PO-99275", "Database disaster recovery test backup", "6,200.00", "0.00", "6,200.00", "Approved", "Net 30"],
        # Anomaly 2: DUPLICATE Invoice Number INV-2024-1042 with identical amount from same vendor 6 days later!
        ["INV-2024-1042", "2024-10-16", "2024-11-15", "VND-7714", "Skyline Telecom Network", "TX-3391028", "PO-99288", "VoIP SIP trunking & global conference bridges", "9,850.00", "788.00", "9,062.00", "Pending", "Net 30"],
        ["INV-2024-1012", "2024-10-17", "2024-11-16", "VND-4011", "Apex Office Supplies", "TX-8829104", "PO-99292", "Breakroom supplies & coffee service", "1,850.00", "148.00", "1,702.00", "Approved", "Net 30"],
        # Anomaly 3: Missing Due_Date and Missing Tax_Amount
        ["INV-2024-1013", "2024-10-18", "", "VND-8190", "Vanguard Industrial Gases", "TX-9920145", "PO-99301", "Liquid nitrogen refill bulk cylinder", "8,920.00", "", "8,920.00", "Pending", "Net 30"],
        ["INV-2024-1014", "2024-10-19", "2024-11-18", "VND-3392", "Crestview Facilities Mgmt", "TX-9938210", "PO-99310", "Pest control & sanitation service", "3,100.00", "248.00", "2,852.00", "Approved", "Net 30"],
        # Anomaly 4: Unusual Amount - $99,500 just $500 below $100k Board Authorization limit!
        ["INV-2024-1015", "2024-10-21", "2024-11-20", "VND-9102", "Silverline Management Consulting", "TX-1182930", "PO-99325", "Strategic restructuring advisory Phase 1", "99,500.00", "0.00", "99,500.00", "Pending", "Net 30"],
        ["INV-2024-1016", "2024-10-22", "2024-11-21", "VND-8831", "Summit Logistics LLC", "TX-7749201", "PO-99332", "Expedited domestic air cargo freight", "5,440.00", "435.20", "5,004.80", "Approved", "Net 30"],
        # Anomaly 5: Round Suspicious Consulting Amount with no PO
        ["INV-2024-1017", "2024-10-24", "2024-11-08", "VND-9944", "Kestrel Global Advisory", "TX-3382910", "", "Special market research briefing", "50,000.00", "0.00", "50,000.00", "Pending", "Net 15"],
        ["INV-2024-1018", "2024-10-25", "2024-11-24", "VND-1044", "Pinnacle Legal Partners", "TX-4491029", "PO-99348", "Trademark filings international Madrid system", "11,200.00", "0.00", "11,200.00", "Approved", "Net 30"],
        # Anomaly 6: Massive spike $1,250,000 equipment invoice - 15x vendor average
        ["INV-2024-1019", "2024-10-26", "2024-11-25", "VND-5521", "Harbor IT Hardware", "TX-6629104", "PO-99360", "Enterprise SAN Storage Array rack replacement", "1,250,000.00", "100,000.00", "1,150,000.00", "Pending", "Net 30"],
        ["INV-2024-1020", "2024-10-28", "2024-11-27", "VND-6612", "Beacon Security Guards", "TX-5519203", "PO-99371", "CCTV camera replacement & access card badges", "7,600.00", "608.00", "6,992.00", "Approved", "Net 30"]
    ]
    with open(path, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerows(rows)
    print(f"Generated {path}")

def generate_csv_expenses(path):
    rows = [
        ["Claim_ID", "Employee_ID", "Employee_Name", "Department", "Expense_Date", "Expense_Category", "Merchant_Name", "Amount", "Currency", "Receipt_Attached", "Business_Purpose", "Approval_Status"],
        ["EXP-8801", "EMP-102", "Sarah Jenkins", "Marketing", "2024-09-02", "Meals & Entertainment", "Bistro Moderne", "84.50", "USD", "Yes", "Lunch meeting with creative branding agency", "Approved"],
        ["EXP-8802", "EMP-102", "Sarah Jenkins", "Marketing", "2024-09-04", "Airfare", "United Airlines", "540.00", "USD", "Yes", "Flight to Chicago Brand Expo 2024", "Approved"],
        ["EXP-8803", "EMP-102", "Sarah Jenkins", "Marketing", "2024-09-06", "Lodging", "Hyatt Regency Chicago", "720.00", "USD", "Yes", "2 nights hotel accommodation Expo", "Approved"],
        # Anomaly 1: Duplicate flight expense (First instance)
        ["EXP-8821", "EMP-205", "Marcus Vance", "Sales", "2024-09-14", "Airfare", "Delta Air Lines", "1,248.50", "USD", "Yes", "Round-trip SFO to JFK client pitch", "Approved"],
        ["EXP-8822", "EMP-205", "Marcus Vance", "Sales", "2024-09-15", "Lodging", "Marriott Marquis NY", "950.00", "USD", "Yes", "2 nights client presentations", "Approved"],
        # Anomaly 2: Extreme luxury dinner violation ($3,450 vs $100 per head cap)
        ["EXP-8823", "EMP-205", "Marcus Vance", "Sales", "2024-09-16", "Meals & Entertainment", "Le Bernardin NYC", "3,450.00", "USD", "Yes", "Executive team dinner & celebration", "Approved"],
        ["EXP-8824", "EMP-309", "David Chen", "Engineering", "2024-09-18", "Software Subscriptions", "GitHub Enterprise", "250.00", "USD", "Yes", "Developer seats monthly billing", "Approved"],
        ["EXP-8825", "EMP-309", "David Chen", "Engineering", "2024-09-19", "Office Supplies", "Amazon Business", "115.00", "USD", "Yes", "Ergonomic keyboard and monitor stand", "Approved"],
        # Anomaly 1: DUPLICATE Flight Expense EXP-8845 - Identical Marcus Vance Delta ticket $1,248.50 claimed again!
        ["EXP-8845", "EMP-205", "Marcus Vance", "Sales", "2024-09-14", "Airfare", "Delta Air Lines", "1,248.50", "USD", "Yes", "Round-trip SFO to JFK client sales pitch", "Pending"],
        # Anomaly 3: Structuring under $50 receipt requirement threshold by same employee
        ["EXP-8826", "EMP-414", "Elena Rostova", "Operations", "2024-09-21", "Meals & Entertainment", "Corner Cafe Express", "49.50", "USD", "No", "Team coffee & morning debrief", "Pending"],
        ["EXP-8827", "EMP-414", "Elena Rostova", "Operations", "2024-09-22", "Meals & Entertainment", "Corner Cafe Express", "49.00", "USD", "No", "Team lunch working session", "Pending"],
        ["EXP-8828", "EMP-414", "Elena Rostova", "Operations", "2024-09-23", "Meals & Entertainment", "Corner Cafe Express", "48.75", "USD", "No", "Client refreshments meeting", "Pending"],
        ["EXP-8829", "EMP-414", "Elena Rostova", "Operations", "2024-09-24", "Meals & Entertainment", "Corner Cafe Express", "49.80", "USD", "No", "Project post-mortem catering", "Pending"],
        # Anomaly 4: Weekend luxury hotel with no business purpose documented
        ["EXP-8830", "EMP-501", "Robert Sterling", "Executive", "2024-09-27", "Lodging", "The Ritz-Carlton South Beach", "1,890.00", "USD", "Yes", "Executive strategy weekend trip", "Approved"],
        ["EXP-8831", "EMP-102", "Sarah Jenkins", "Marketing", "2024-09-28", "Mileage", "Personal Vehicle (310 mi)", "207.70", "USD", "Yes", "Regional client agency visitation", "Approved"],
        ["EXP-8832", "EMP-309", "David Chen", "Engineering", "2024-09-28", "Software Subscriptions", "JetBrains All Products", "490.00", "USD", "Yes", "Annual IDE licenses for dev leads", "Approved"],
        ["EXP-8833", "EMP-602", "Claire Dubois", "Finance", "2024-09-29", "Meals & Entertainment", "Capital Grille", "310.00", "USD", "Yes", "Quarter-end audit closing dinner (4 attendees)", "Approved"],
        ["EXP-8834", "EMP-205", "Marcus Vance", "Sales", "2024-09-30", "Mileage", "Uber Technologies Inc", "460.00", "USD", "Yes", "Client airport transfers & Manhattan transit", "Pending"],
        ["EXP-8835", "EMP-602", "Claire Dubois", "Finance", "2024-09-30", "Office Supplies", "Office Depot", "145.20", "USD", "Yes", "Audit document binders and archival boxes", "Approved"]
    ]
    with open(path, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerows(rows)
    print(f"Generated {path}")

def generate_csv_transactions(path):
    rows = [
        ["Transaction_ID", "Posting_Date", "Posting_Time", "Account_Code", "Account_Description", "Debit_Amount", "Credit_Amount", "Preparer_ID", "Approver_ID", "Vendor_or_Entity", "Description", "Payment_Method"],
        ["TXN-90401", "2024-10-02", "09:14:22", "5010", "Office Administrative Expense", "2,450.00", "0.00", "PREP-104", "APPR-201", "Quill Corp", "Bulk toner & paper reams", "ACH"],
        ["TXN-90402", "2024-10-03", "11:25:40", "6020", "IT Maintenance & Software", "14,500.00", "0.00", "PREP-108", "APPR-205", "Cisco Systems", "Network switch support renewal", "ACH"],
        # Anomaly 1: Duplicate payment (First instance)
        ["TXN-90390", "2024-10-04", "14:10:12", "6030", "Cloud Computing Infrastructure", "38,450.00", "0.00", "PREP-108", "APPR-205", "Global Cloud Infrastructure", "AWS hosting billing Inv #INV-88912", "Wire"],
        ["TXN-90404", "2024-10-05", "16:45:00", "5040", "Facilities Rent & Utilities", "26,000.00", "0.00", "PREP-102", "APPR-202", "Hudson Commercial Realty", "HQ Floor 4 monthly lease", "Wire"],
        # Anomaly 2: Weekend 2:47 AM Posting + Segregation of Duties Violation (Preparer == Approver!)
        ["TXN-90412", "2024-10-06", "02:47:18", "6090", "Special Strategic Projects", "74,200.00", "0.00", "JSMITH", "JSMITH", "Apex Horizon Advisory Ltd", "Consulting services phase II", "Wire"],
        ["TXN-90406", "2024-10-08", "10:05:11", "5020", "Travel & Entertainment", "3,820.00", "0.00", "PREP-105", "APPR-204", "American Express Corp", "Corporate card settlement cycle 10", "ACH"],
        # Anomaly 3: Structuring / Threshold Split (Part 1: $9,850 under $10,000 limit)
        ["TXN-90430", "2024-10-10", "13:40:05", "5080", "Contract Logistics Services", "9,850.00", "0.00", "PREP-112", "APPR-201", "Vanguard Logistics Ltd", "Expedited warehouse transfer batch A", "ACH"],
        # Anomaly 3: Structuring / Threshold Split (Part 2: $9,920 under $10,000 limit posted 14 mins later to same vendor!)
        ["TXN-90431", "2024-10-10", "13:54:19", "5080", "Contract Logistics Services", "9,920.00", "0.00", "PREP-112", "APPR-201", "Vanguard Logistics Ltd", "Expedited warehouse transfer batch B", "ACH"],
        ["TXN-90409", "2024-10-12", "15:20:30", "5010", "Office Administrative Expense", "1,200.00", "0.00", "PREP-104", "APPR-201", "Staples Business Adv", "Breakroom supplies", "ACH"],
        # Anomaly 4: Suspicious Round Number $100,000 with vague description
        ["TXN-90455", "2024-10-15", "17:15:00", "6090", "Special Strategic Projects", "100,000.00", "0.00", "PREP-109", "APPR-203", "Apex Strategic Advisory Ltd", "Q3 Facilitation Services Retainer", "Wire"],
        # Anomaly 5: Urgent manual check to offshore entity
        ["TXN-90466", "2024-10-17", "16:58:44", "7050", "Miscellaneous Operating", "45,000.00", "0.00", "PREP-102", "APPR-202", "Bermuda Holdings Special Purpose LLC", "Emergency settlement agreement", "Check"],
        # Anomaly 1: DUPLICATE payment TXN-90472 - Exact duplicate of TXN-90390 $38,450 to same vendor with same invoice #INV-88912
        ["TXN-90472", "2024-10-19", "11:05:32", "6030", "Cloud Computing Infrastructure", "38,450.00", "0.00", "PREP-108", "APPR-205", "Global Cloud Infrastructure", "AWS hosting billing Inv #INV-88912", "Wire"],
        ["TXN-90413", "2024-10-21", "10:30:15", "5070", "Marketing & Public Relations", "18,900.00", "0.00", "PREP-105", "APPR-204", "Ogilvy Brand Partners", "Digital ad placement campaign", "ACH"],
        # Anomaly 6: Another Segregation of Duties Violation (Preparer == Approver)
        ["TXN-90488", "2024-10-24", "19:12:00", "6010", "Equipment Maintenance", "29,800.00", "0.00", "APPR-201", "APPR-201", "Titan Machinery Repair", "Press calibration & hydraulic seal", "ACH"],
        ["TXN-90415", "2024-10-26", "14:22:18", "5010", "Office Administrative Expense", "3,150.00", "0.00", "PREP-104", "APPR-201", "FedEx Express Shipping", "Monthly express document pouches", "ACH"]
    ]
    with open(path, mode='w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerows(rows)
    print(f"Generated {path}")

# Minimal robust standard PDF generator
class MiniPdfWriter:
    def __init__(self):
        self.pages = []
        self.fonts = {"F1": "Helvetica", "F2": "Helvetica-Bold", "F3": "Helvetica-Oblique"}

    def add_page(self, commands):
        self.pages.append(commands)

    def write(self, filepath):
        # Build PDF structure
        objects = []
        # obj 1: Catalog
        # obj 2: Pages
        # obj 3..: Font objects
        # obj x..: Page & Content objects

        # We need byte offsets
        catalog_obj_id = 1
        pages_obj_id = 2
        
        font_obj_ids = {}
        curr_id = 3
        for ftag, fname in self.fonts.items():
            font_obj_ids[ftag] = curr_id
            curr_id += 1

        page_and_content_ids = []
        for _ in self.pages:
            page_id = curr_id
            content_id = curr_id + 1
            page_and_content_ids.append((page_id, content_id))
            curr_id += 2

        num_objects = curr_id - 1

        body_bytes = []
        offsets = {}

        def record_obj(oid, content_bytes):
            offsets[oid] = sum(len(b) for b in body_bytes)
            body_bytes.append(f"{oid} 0 obj\n".encode("latin1"))
            body_bytes.append(content_bytes)
            body_bytes.append(b"\nendobj\n")

        # Header
        body_bytes.append(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")

        # 1: Catalog
        record_obj(catalog_obj_id, f"<< /Type /Catalog /Pages {pages_obj_id} 0 R >>".encode("latin1"))

        # 2: Pages
        kids_str = " ".join([f"{p[0]} 0 R" for p in page_and_content_ids])
        record_obj(pages_obj_id, f"<< /Type /Pages /Kids [{kids_str}] /Count {len(self.pages)} >>".encode("latin1"))

        # Fonts
        for ftag, fname in self.fonts.items():
            fid = font_obj_ids[ftag]
            record_obj(fid, f"<< /Type /Font /Subtype /Type1 /BaseFont /{fname} >>".encode("latin1"))

        # Pages and Contents
        font_res_str = " ".join([f"/{ftag} {fid} 0 R" for ftag, fid in font_obj_ids.items()])
        for i, (page_id, content_id) in enumerate(page_and_content_ids):
            # Page obj
            record_obj(page_id, f"<< /Type /Page /Parent {pages_obj_id} 0 R /MediaBox [0 0 612 792] /Resources << /Font << {font_res_str} >> >> /Contents {content_id} 0 R >>".encode("latin1"))

            # Content stream
            stream_content = self.pages[i].encode("latin1")
            stream_obj = f"<< /Length {len(stream_content)} >>\nstream\n".encode("latin1") + stream_content + b"\nendstream"
            record_obj(content_id, stream_obj)

        # xref
        xref_offset = sum(len(b) for b in body_bytes)
        xref_bytes = [f"xref\n0 {num_objects + 1}\n".encode("latin1")]
        xref_bytes.append(b"0000000000 65535 f \n")
        for oid in range(1, num_objects + 1):
            offset = offsets[oid]
            xref_bytes.append(f"{offset:010d} 00000 n \n".encode("latin1"))

        trailer = f"trailer\n<< /Size {num_objects + 1} /Root {catalog_obj_id} 0 R >>\nstartxref\n{xref_offset}\n%%EOF\n".encode("latin1")

        with open(filepath, "wb") as f:
            for b in body_bytes:
                f.write(b)
            for b in xref_bytes:
                f.write(b)
            f.write(trailer)
        print(f"Generated PDF: {filepath}")

def sanitize_pdf_text(text):
    return text.replace('\\', '\\\\').replace('(', '\\(').replace(')', '\\)')

def build_pdf_page(title, subtitle, badge_text, sections, page_num=1, total_pages=1):
    cmds = []
    # Background accents
    # Top header bar (Navy: 0.05 0.12 0.25)
    cmds.append("0.05 0.12 0.25 rg 0 740 612 52 re f")
    # Top accent line (Light Blue: 0.22 0.74 0.97)
    cmds.append("0.22 0.74 0.97 rg 0 736 612 4 re f")
    
    # Header text
    cmds.append("BT /F2 14 Tf 1 1 1 rg 40 762 Td (" + sanitize_pdf_text(title) + ") Tj ET")
    cmds.append("BT /F3 9 Tf 0.85 0.92 1 rg 40 748 Td (" + sanitize_pdf_text(subtitle) + ") Tj ET")
    
    # Badge at top right
    cmds.append("BT /F2 9 Tf 1 1 0.6 rg 450 758 Td (" + sanitize_pdf_text(badge_text) + ") Tj ET")

    # Content
    y = 705
    for sec in sections:
        stype = sec.get("type", "p")
        if stype == "h2":
            y -= 14
            cmds.append(f"0.1 0.2 0.4 rg 40 {y-3} 532 1 re f") # subtle divider
            cmds.append(f"BT /F2 11 Tf 0.06 0.18 0.42 rg 40 {y} Td (" + sanitize_pdf_text(sec["text"]) + ") Tj ET")
            y -= 14
        elif stype == "h3":
            y -= 8
            cmds.append(f"BT /F2 9.5 Tf 0.15 0.25 0.45 rg 40 {y} Td (" + sanitize_pdf_text(sec["text"]) + ") Tj ET")
            y -= 12
        elif stype == "p":
            cmds.append(f"BT /F1 8.5 Tf 0.15 0.18 0.22 rg 40 {y} Td (" + sanitize_pdf_text(sec["text"]) + ") Tj ET")
            y -= 11
        elif stype == "bullet":
            cmds.append(f"BT /F2 8.5 Tf 0.1 0.4 0.8 rg 48 {y} Td (-) Tj ET")
            cmds.append(f"BT /F1 8.5 Tf 0.2 0.22 0.25 rg 58 {y} Td (" + sanitize_pdf_text(sec["text"]) + ") Tj ET")
            y -= 11
        elif stype == "table_header":
            y -= 6
            cmds.append(f"0.9 0.94 0.98 rg 40 {y-3} 532 14 re f")
            cmds.append(f"0.7 0.8 0.9 rg 40 {y-3} 532 1 re f")
            x = 45
            for col in sec["cols"]:
                cmds.append(f"BT /F2 8 Tf 0.05 0.15 0.35 rg {x} {y} Td (" + sanitize_pdf_text(col["name"]) + ") Tj ET")
                x += col["w"]
            y -= 14
        elif stype == "table_row":
            if sec.get("bg"):
                cmds.append(f"0.96 0.97 0.99 rg 40 {y-2} 532 12 re f")
            x = 45
            for col in sec["cols"]:
                font = "/F2" if col.get("bold") else "/F1"
                color = col.get("color", "0.15 0.18 0.22")
                cmds.append(f"BT {font} 7.5 Tf {color} rg {x} {y} Td (" + sanitize_pdf_text(col["val"]) + ") Tj ET")
                x += col["w"]
            y -= 12
        elif stype == "callout":
            y -= 6
            cmds.append(f"0.98 0.95 0.90 rg 40 {y-18} 532 24 re f")
            cmds.append(f"0.85 0.55 0.1 rg 40 {y-18} 4 24 re f")
            cmds.append(f"BT /F2 8 Tf 0.6 0.3 0.0 rg 48 {y-2} Td (" + sanitize_pdf_text(sec["title"]) + ") Tj ET")
            cmds.append(f"BT /F1 7.5 Tf 0.25 0.25 0.25 rg 48 {y-12} Td (" + sanitize_pdf_text(sec["text"]) + ") Tj ET")
            y -= 26

    # Footer
    cmds.append("0.85 0.88 0.92 rg 40 35 532 1 re f")
    cmds.append(f"BT /F3 7.5 Tf 0.45 0.5 0.55 rg 40 24 Td (CONFIDENTIAL - FICTIONAL TRAINING ARTIFACT - FOR PROMPT ENGINEERING WORKSHOP USE ONLY) Tj ET")
    cmds.append(f"BT /F2 7.5 Tf 0.3 0.35 0.45 rg 520 24 Td (Page {page_num} of {total_pages}) Tj ET")

    return "\n".join(cmds)

def generate_pdf_financial_report(path):
    writer = MiniPdfWriter()
    
    # Page 1
    sections_p1 = [
        {"type": "h2", "text": "1. Executive Summary & Quarterly Performance Scorecard"},
        {"type": "p", "text": "Meridian Global Technologies closed Q3 2024 with total net revenues of $44.1M, representing an 8.5% shortfall"},
        {"type": "p", "text": "against budget ($48.2M). Gross margins suffered substantial compression from 60.0% to 51.2% (down 880 bps), driven by"},
        {"type": "p", "text": "unbudgeted cloud infrastructure overrun and supply-chain logistics surcharge premiums."},
        {"type": "p", "text": "Operating Income fell sharply to $2.4M compared to budgeted $8.1M (-70.4%), triggering debt covenant review threshold warnings."},
        
        {"type": "h2", "text": "2. Financial Performance Summary Table (USD in Millions)"},
        {"type": "table_header", "cols": [
            {"name": "Financial Metric", "w": 150},
            {"name": "Q3 Budget", "w": 90},
            {"name": "Q3 Actual", "w": 90},
            {"name": "Variance ($)", "w": 90},
            {"name": "Variance (%)", "w": 60},
            {"name": "Status", "w": 50}
        ]},
        {"type": "table_row", "bg": False, "cols": [
            {"val": "Gross Revenue", "w": 150, "bold": True},
            {"val": "$48.20M", "w": 90},
            {"val": "$44.10M", "w": 90},
            {"val": "-$4.10M", "w": 90, "color": "0.7 0.1 0.1"},
            {"val": "-8.5%", "w": 60, "color": "0.7 0.1 0.1"},
            {"val": "UNFAV", "w": 50, "bold": True, "color": "0.7 0.1 0.1"}
        ]},
        {"type": "table_row", "bg": True, "cols": [
            {"val": "Cost of Goods Sold (COGS)", "w": 150},
            {"val": "$19.30M", "w": 90},
            {"val": "$21.50M", "w": 90},
            {"val": "+$2.20M", "w": 90, "color": "0.7 0.1 0.1"},
            {"val": "+11.4%", "w": 60, "color": "0.7 0.1 0.1"},
            {"val": "UNFAV", "w": 50, "bold": True, "color": "0.7 0.1 0.1"}
        ]},
        {"type": "table_row", "bg": False, "cols": [
            {"val": "Gross Profit", "w": 150, "bold": True},
            {"val": "$28.90M", "w": 90},
            {"val": "$22.60M", "w": 90},
            {"val": "-$6.30M", "w": 90, "color": "0.7 0.1 0.1"},
            {"val": "-21.8%", "w": 60, "color": "0.7 0.1 0.1"},
            {"val": "UNFAV", "w": 50, "bold": True, "color": "0.7 0.1 0.1"}
        ]},
        {"type": "table_row", "bg": True, "cols": [
            {"val": "Gross Margin %", "w": 150},
            {"val": "60.0%", "w": 90},
            {"val": "51.2%", "w": 90},
            {"val": "-880 bps", "w": 90, "color": "0.7 0.1 0.1"},
            {"val": "-14.7%", "w": 60, "color": "0.7 0.1 0.1"},
            {"val": "ALERT", "w": 50, "bold": True, "color": "0.8 0.4 0.0"}
        ]},
        {"type": "table_row", "bg": False, "cols": [
            {"val": "Research & Development (R&D)", "w": 150},
            {"val": "$3.00M", "w": 90},
            {"val": "$4.15M", "w": 90},
            {"val": "+$1.15M", "w": 90, "color": "0.7 0.1 0.1"},
            {"val": "+38.3%", "w": 60, "color": "0.7 0.1 0.1"},
            {"val": "UNFAV", "w": 50, "bold": True, "color": "0.7 0.1 0.1"}
        ]},
        {"type": "table_row", "bg": True, "cols": [
            {"val": "Sales & Marketing (S&M)", "w": 150},
            {"val": "$11.20M", "w": 90},
            {"val": "$9.85M", "w": 90},
            {"val": "-$1.35M", "w": 90, "color": "0.1 0.6 0.2"},
            {"val": "-12.1%", "w": 60, "color": "0.1 0.6 0.2"},
            {"val": "FAV", "w": 50, "bold": True, "color": "0.1 0.6 0.2"}
        ]},
        {"type": "table_row", "bg": False, "cols": [
            {"val": "General & Administrative (G&A)", "w": 150},
            {"val": "$6.60M", "w": 90},
            {"val": "$6.20M", "w": 90},
            {"val": "-$0.40M", "w": 90, "color": "0.1 0.6 0.2"},
            {"val": "-6.1%", "w": 60, "color": "0.1 0.6 0.2"},
            {"val": "FAV", "w": 50, "bold": True, "color": "0.1 0.6 0.2"}
        ]},
        {"type": "table_row", "bg": True, "cols": [
            {"val": "Operating Income (EBIT)", "w": 150, "bold": True},
            {"val": "$8.10M", "w": 90},
            {"val": "$2.40M", "w": 90},
            {"val": "-$5.70M", "w": 90, "color": "0.7 0.1 0.1"},
            {"val": "-70.4%", "w": 60, "color": "0.7 0.1 0.1"},
            {"val": "CRITICAL", "w": 50, "bold": True, "color": "0.7 0.1 0.1"}
        ]},

        {"type": "h2", "text": "3. Regional Revenue Breakdown & Operational Observations"},
        {"type": "bullet", "text": "North America: $28.5M vs Budget $27.9M (+2.2%). Stable SaaS expansion and enterprise renewals."},
        {"type": "bullet", "text": "EMEA: $11.2M vs Budget $12.1M (-7.4%). Currency headwinds (EUR/USD) and delayed government tenders."},
        {"type": "bullet", "text": "APAC: $4.4M vs Budget $8.2M (-46.3%). Major regional master distributor entered insolvency proceedings."},
        {"type": "callout", "title": "AUDIT / FINANCE NOTE - MISSING DISCLOSURES:", "text": "Report does not disclose bad-debt provision status for APAC partner ($1.8M open receivables) or Q4 guidance."}
    ]
    page1 = build_pdf_page("MERIDIAN GLOBAL TECHNOLOGIES INC.", "Q3 2024 Financial Performance & Variance Report", "INTERNAL FINANCIAL REVIEW", sections_p1, 1, 1)
    writer.add_page(page1)
    writer.write(path)

    # Also save text version for instant in-browser modal reading
    txt_path = path.replace(".pdf", ".txt")
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write("""MERIDIAN GLOBAL TECHNOLOGIES INC. - Q3 2024 FINANCIAL PERFORMANCE REPORT
================================================================================
Document Classification: Internal Financial Management Review
Reporting Period: Three Months Ended September 30, 2024

1. EXECUTIVE SUMMARY:
Meridian Global Technologies closed Q3 2024 with total net revenues of $44.10M, representing an 8.5% shortfall against budgeted expectations of $48.20M (-$4.10M). Gross margins suffered substantial compression from 60.0% to 51.2% (down 880 bps), driven by unbudgeted cloud infrastructure overruns and supply-chain logistics surcharge premiums. Operating Income fell sharply to $2.40M compared to budgeted $8.10M (-70.4%), triggering debt covenant warning thresholds.

2. FINANCIAL PERFORMANCE SUMMARY TABLE (USD in Millions):
--------------------------------------------------------------------------------
Metric                         Budget    Actual    Variance ($)  Variance (%)  Assessment
--------------------------------------------------------------------------------
Gross Revenue                 $48.20M   $44.10M     -$4.10M         -8.5%      Unfavorable
Cost of Goods Sold (COGS)     $19.30M   $21.50M     +$2.20M        +11.4%      Unfavorable
Gross Profit                  $28.90M   $22.60M     -$6.30M        -21.8%      Unfavorable
Gross Margin %                  60.0%     51.2%    -880 bps        -14.7%      High Alert
Research & Development (R&D)   $3.00M    $4.15M     +$1.15M        +38.3%      Unfavorable
Sales & Marketing (S&M)       $11.20M    $9.85M     -$1.35M        -12.1%      Favorable (freeze)
General & Admin (G&A)          $6.60M    $6.20M     -$0.40M         -6.1%      Favorable
Operating Income (EBIT)        $8.10M    $2.40M     -$5.70M        -70.4%      Critical Deficit
Operating Margin %              16.8%      5.4%   -1140 bps        -67.9%      Severe Deficit
--------------------------------------------------------------------------------

3. REGIONAL REVENUE DYNAMICS:
- North America: $28.5M vs Budget $27.9M (+2.2%). Continued enterprise seat expansion.
- EMEA: $11.2M vs Budget $12.1M (-7.4%). Macro softening in DACH region; EUR exchange devaluation.
- APAC: $4.4M vs Budget $8.2M (-46.3%). Severe contraction following insolvency of regional master distributor (Cathay Cloud Services).

4. COST & VARIANCE DRIVER NOTES:
- Unplanned Cloud Infrastructure Overrun: AWS/GCP bills increased by $1.8M due to inefficient AI prototype deployments without architectural auto-scaling limits.
- R&D Surge (+38.3%): $1.15M above plan due to urgent external contractor engagements for genAI compliance tooling.
- Sales Freeze (-12.1%): S&M variance resulted from a general headcount freeze instituted in August.

5. IDENTIFIED GAPS & MISSING MANAGEMENT DISCLOSURES:
- Missing Bad Debt Reserve Disclosure: Cathay Cloud Services owes $1.8M in past-due receivables; report is silent on write-off or credit insurance.
- Omission of Debt Covenants: Minimum Interest Coverage ratio is 2.5x; Q3 drop may cause technical breach.
- No Q4 Forward Guidance: Absence of updated FY forecasts or remedial operational restructuring plans.
""")
    print(f"Generated text mirror: {txt_path}")

def generate_pdf_audit_observations(path):
    writer = MiniPdfWriter()
    sections = [
        {"type": "h2", "text": "INTERNAL AUDIT DRAFT OBSERVATIONS - OPERATIONS & CONTROLS"},
        {"type": "p", "text": "Atlas Manufacturing Group | Engagement Reference: IA-2024-Q3-OPS"},
        {"type": "p", "text": "This document contains raw draft observations submitted by staff auditors for supervisory review prior to issuance."},
        
        {"type": "h2", "text": "Draft Finding 1: IT Access and Privileged User De-provisioning"},
        {"type": "bullet", "text": "Condition: Some terminated employees still had active ERP logins after leaving the company."},
        {"type": "bullet", "text": "Criteria: Standard IT security policies require prompt account termination."},
        {"type": "bullet", "text": "Cause: Human Resources does not always notify the IT helpdesk in time when employees depart."},
        {"type": "bullet", "text": "Effect: Unauthorized persons could potentially log in and tamper with financial data."},
        {"type": "bullet", "text": "Recommendation: HR and IT should communicate better and hold monthly synchronization meetings."},
        {"type": "callout", "title": "SUPERVISORY REVIEW NOTE:", "text": "CRITICAL GAPS: Vague language ('some employees'). Missing exact sample size, duration of active accounts, and whether any unauthorized access occurred."},

        {"type": "h2", "text": "Draft Finding 2: Fixed Asset Tagging and Physical Verification"},
        {"type": "bullet", "text": "Condition: Fixed asset tags were missing from several factory machines in Plant 3."},
        {"type": "bullet", "text": "Criteria: Fixed Asset Policy Sec 4.2 states all capital assets >$5,000 must display barcoded ID tags."},
        {"type": "bullet", "text": "Cause: Maintenance technicians replaced machine casing covers during maintenance without re-tagging."},
        {"type": "bullet", "text": "Effect: Potential risk of asset misappropriation or inaccurate plant depreciation schedules."},
        {"type": "bullet", "text": "Recommendation: Plant supervisors should conduct an immediate recount of all machines."},
        {"type": "callout", "title": "SUPERVISORY REVIEW NOTE:", "text": "MISSING EVIDENCE: Total book value of unverified assets not stated. Sample size inspected vs total population omitted."},

        {"type": "h2", "text": "Draft Finding 3: Vendor Master File Modification Authorizations"},
        {"type": "bullet", "text": "Condition: Vendor bank account numbers were changed in ERP following email requests without secondary callback."},
        {"type": "bullet", "text": "Criteria: Treasury Control Standard TCS-10 requires authenticated voice callback to existing phone on file."},
        {"type": "bullet", "text": "Cause: AP staff felt pressured by rush payment deadlines from procurement coordinators."},
        {"type": "bullet", "text": "Effect: Critical exposure to Business Email Compromise (BEC) and diversion of electronic disbursements."},
        {"type": "bullet", "text": "Recommendation: Retrain AP staff on callback verification procedures."},
        {"type": "callout", "title": "SUPERVISORY REVIEW NOTE:", "text": "HIGH RISK: Lacks forensic lookback! Were fraudulent payments actually made to these altered accounts? Urgent verification required."}
    ]
    page = build_pdf_page("ATLAS MANUFACTURING GROUP", "Internal Audit Findings Draft Memorandum", "CONFIDENTIAL DRAFT", sections, 1, 1)
    writer.add_page(page)
    writer.write(path)

    # Also save text version
    txt_path = path.replace(".pdf", ".txt")
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write("""ATLAS MANUFACTURING GROUP - INTERNAL AUDIT DIVISION
================================================================================
DRAFT AUDIT OBSERVATIONS MEMORANDUM
Engagement: Operational and Financial Control Assessment (Q3 2024)
Audit Ref: IA-2024-Q3-OPS | Status: Pending Supervisory Quality Review

OBSERVATION 1: IT ACCESS AND PRIVILEGED DE-PROVISIONING
--------------------------------------------------------------------------------
- Condition: Some terminated employees still had active ERP logins after leaving the company.
- Criteria: Standard IT security policies require prompt account termination upon separation.
- Cause: Human Resources does not always notify the IT helpdesk in time when employees depart.
- Effect: Unauthorized persons could potentially log in and tamper with financial data.
- Recommendation: HR and IT should communicate better and hold monthly synchronization meetings.
[AUDIT SUPERVISOR NOTES]:
* Ambiguity: What is 'some'? Exact sample count missing (e.g. 8 of 25 sampled).
* Missing evidence: No log inspection to verify whether accounts were accessed post-termination.
* Vague recommendation: Needs automated HR-to-IT ticketing API or 24-hour SLA.

OBSERVATION 2: FIXED ASSET TAGGING AND PHYSICAL VERIFICATION
--------------------------------------------------------------------------------
- Condition: Fixed asset tags were missing from several factory machines in Plant 3.
- Criteria: Fixed Asset Policy Sec 4.2 states all capital assets >$5,000 must display barcoded ID tags.
- Cause: Maintenance technicians replaced machine casing covers during maintenance without re-tagging.
- Effect: Potential risk of asset misappropriation or inaccurate plant depreciation schedules.
- Recommendation: Plant supervisors should conduct an immediate recount of all machines.
[AUDIT SUPERVISOR NOTES]:
* Lack of quantification: Total asset value at risk unknown.
* Incomplete scope: Was Plant 1 and Plant 2 inspected?
* Weak corrective action: Needs formal reconciliation between fixed asset register and physical tags.

OBSERVATION 3: VENDOR MASTER FILE MODIFICATION CONTROLS
--------------------------------------------------------------------------------
- Condition: Vendor bank account numbers were changed in the ERP following email requests without secondary callback.
- Criteria: Treasury Control Standard TCS-10 requires authenticated out-of-band voice callback to verified number.
- Cause: AP staff felt pressured by rush payment deadlines from procurement coordinators.
- Effect: Critical exposure to Business Email Compromise (BEC) and diversion of electronic disbursements.
- Recommendation: Retrain AP staff on callback verification procedures.
[AUDIT SUPERVISOR NOTES]:
* Severe Risk: No forensic payment lookback mentioned! Did any fraudulent funds leave the company?
* Missing timeframe: What audit period was sampled? How many vendor bank changes occurred?
""")
    print(f"Generated text mirror: {txt_path}")

def generate_pdf_procurement_policy(path):
    writer = MiniPdfWriter()
    sections = [
        {"type": "h2", "text": "APEX GLOBAL CORP | POLICY POL-FIN-204"},
        {"type": "p", "text": "Subject: Global Procurement, Purchasing Authority, and Payment Disbursement Framework"},
        {"type": "p", "text": "Effective Date: January 1, 2024 | Scope: All Global Subsidiaries and Operating Units"},

        {"type": "h2", "text": "Section 1: Requisition and Competitive Bidding Thresholds"},
        {"type": "bullet", "text": "1.1 Purchases < $15,000: Competitive bidding is optional. Verbal quotes acceptable without document retention."},
        {"type": "bullet", "text": "1.2 Purchases $15,000 - $100,000: Minimum of two written competitive supplier quotations required."},
        {"type": "bullet", "text": "1.3 Purchases > $100,000: Formal RFP process managed by Central Procurement Committee."},
        {"type": "callout", "title": "AUDIT RED FLAG (1.1):", "text": "Verbal quotes without documentation retention creates significant bid-rigging and favoritism risks."},

        {"type": "h2", "text": "Section 2: Vendor Onboarding & Master File Maintenance"},
        {"type": "bullet", "text": "2.1 Procurement Buyers are authorized to directly create new vendor master profiles in ERP for speedy onboarding."},
        {"type": "bullet", "text": "2.2 Vendor Tax ID verification is recommended but can be deferred until the second payment cycle."},
        {"type": "callout", "title": "CRITICAL SEGREGATION OF DUTIES DEFECT (2.1):", "text": "Procurement Buyers who issue POs must NEVER have permissions to create or alter vendor master records."},

        {"type": "h2", "text": "Section 3: Receiving & Three-Way Match Verification"},
        {"type": "bullet", "text": "3.1 Three-Way Match (PO, Warehouse Goods Receipt, Vendor Invoice) is mandatory for invoices > $25,000."},
        {"type": "bullet", "text": "3.2 Invoices below $25,000 require only Department Manager email approval; Goods Receipt match is waived."},
        {"type": "callout", "title": "MAJOR CONTROL GAP (3.2):", "text": "Waiving Three-Way Match for invoices under $25,000 permits payment for phantom or unreceived goods ($24,999 loophole)."},

        {"type": "h2", "text": "Section 4: Disbursement Sign-Off Authority Matrix"},
        {"type": "bullet", "text": "4.1 Department Director: Sole signature authority up to $250,000 for budgeted operational disbursements."},
        {"type": "bullet", "text": "4.2 VP & Controller: Dual signature required for disbursements exceeding $250,000."},
        {"type": "bullet", "text": "4.3 Emergency Wire Transfers: May proceed with informal email approval from any Officer, documentation due within 30 days."}
    ]
    page = build_pdf_page("APEX GLOBAL CORPORATION", "Procurement & Payment Authorization Policy POL-FIN-204", "GOVERNANCE POLICY", sections, 1, 1)
    writer.add_page(page)
    writer.write(path)

    # Also save text version
    txt_path = path.replace(".pdf", ".txt")
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write("""APEX GLOBAL CORPORATION - CORPORATE GOVERNANCE POLICY
================================================================================
Policy Document: POL-FIN-204 | Revision: 4.1
Title: Global Procurement, Purchasing Authority, and Payment Disbursement Framework
Effective Date: January 1, 2024 | Next Review: December 2025
Target Audience: All Employees, Procurement Officers, Accounts Payable, Finance Directors

SECTION 1: PURCHASE REQUISITIONS & COMPETITIVE BIDDING THRESHOLDS
1.1 Purchases under $15,000: Competitive bidding is optional. Verbal quotes are acceptable without mandatory document retention.
1.2 Purchases $15,000 to $100,000: Minimum of two written competitive supplier quotations required prior to PO issuance.
1.3 Purchases exceeding $100,000: Mandatory formal RFP process managed by the Central Procurement Committee with at least 3 qualified tenders.
1.4 Sole Source Justifications: Permitted with written authorization from Department Head only.

SECTION 2: VENDOR ONBOARDING & ERP MASTER FILE MAINTENANCE
2.1 Procurement Officers and Buyers are granted operational permissions to create new vendor profiles directly in the ERP system to expedite urgent onboarding.
2.2 Vendor Tax ID and W-9/W-8BEN documentation is recommended upon initial setup, but can be deferred until the second payment cycle.
2.3 Bank detail updates can be processed based on signed letterhead attached to supplier email.

SECTION 3: GOODS RECEIPT & THREE-WAY MATCHING CONTROLS
3.1 Automated Three-Way Matching (Purchase Order, Warehouse Receiving Slip, and Vendor Invoice) is strictly enforced for all invoices exceeding $25,000.
3.2 Invoices below $25,000 are exempt from three-way matching and require only Department Manager email sign-off before payment scheduling.

SECTION 4: PAYMENT APPROVAL MATRIX (DELEGATION OF AUTHORITY)
4.1 Department Director: Sole signature authority up to $250,000 for budgeted operational expenditures.
4.2 VP of Finance / Corporate Controller: Dual signature required for all disbursements exceeding $250,000.
4.3 Emergency Wire Disbursements: In time-critical operational emergencies, wire transfers can be executed based on email or verbal consent from any C-suite executive, with formal documentation submitted within 30 business days.

SECTION 5: MONITORING & AUDIT CLAUSES
5.1 Procurement logs shall be archived for 3 years.
5.2 Periodic audit reviews are scheduled on an ad-hoc basis as determined by department leadership.
""")
    print(f"Generated text mirror: {txt_path}")

if __name__ == "__main__":
    data_dir = os.path.join(os.path.dirname(__file__), "data")
    os.makedirs(data_dir, exist_ok=True)
    generate_csv_invoices(os.path.join(data_dir, "finance_exercise_1_invoices.csv"))
    generate_csv_expenses(os.path.join(data_dir, "finance_exercise_2_expenses.csv"))
    generate_csv_transactions(os.path.join(data_dir, "audit_exercise_3_transactions.csv"))
    generate_pdf_financial_report(os.path.join(data_dir, "finance_exercise_3_financial_report.pdf"))
    generate_pdf_audit_observations(os.path.join(data_dir, "audit_exercise_1_observations.pdf"))
    generate_pdf_procurement_policy(os.path.join(data_dir, "audit_exercise_2_procurement_control_policy.pdf"))
    print("All workshop assets generated successfully!")
