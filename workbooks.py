import subprocess
from datetime import date
from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.worksheet.datavalidation import DataValidation

BLUE, YELLOW = '173BA8', 'E2E9FC'
LAST_ROW = 1500

TEXTS = {
    'rittenregistratie-2027': dict(
        car='Auto van de zaak', claim='Kilometers declareren', title='Rittenregistratie 2027', claim_title='Kilometers declareren 2027',
        fields=['Merk en type', 'Kenteken', 'In gebruik vanaf', 'In gebruik tot', 'Kilometerstand bij de start'],
        sample=['Skoda Octavia', 'AB-123-C', date(2027, 1, 1), None, 41200],
        private_total='Privékilometers', private_left='Nog over tot 500', business_total='Zakelijke kilometers',
        columns=['Datum', 'Beginstand', 'Eindstand', 'Kilometers', 'Van', 'Naar', 'Soort', 'Afwijkende route', 'Privé-omrijkilometers'],
        kinds=['Zakelijk', 'Privé'], note='De grijze rijen zijn voorbeelden. Vul je eigen ritten eroverheen in.',
        rate='Tarief per km', limit='Maximum per enkele rit (leeg = geen)', claimable='Te declareren', driven='Gereden km', left='Over voor de fiscale uitruil',
        claim_columns=['Datum', 'Van', 'Naar', 'Kilometers', 'Telt mee', 'Bedrag'], home='Thuis', work='Werk', date_format='dd-mm-yyyy'),
    'mileage-log-2027': dict(
        car='Company car', claim='Claiming mileage', title='Mileage log 2027', claim_title='Claiming mileage 2027',
        fields=['Make and model', 'Licence plate', 'In use from', 'In use until', 'Odometer at the start'],
        sample=['Skoda Octavia', 'AB-123-C', date(2027, 1, 1), None, 41200],
        private_total='Private kilometres', private_left='Left until 500', business_total='Business kilometres',
        columns=['Date', 'Start reading', 'End reading', 'Kilometres', 'From', 'To', 'Kind', 'Different route', 'Private detour km'],
        kinds=['Business', 'Private'], note='The grey rows are examples. Write your own trips over them.',
        rate='Rate per km', limit='Maximum per single trip (empty = none)', claimable='To claim', driven='Kilometres driven', left='Left for the tax-free exchange',
        claim_columns=['Date', 'From', 'To', 'Kilometres', 'Counts', 'Amount'], home='Home', work='Work', date_format='dd-mm-yyyy'),
}


def heading(sheet, text):
    sheet['A1'] = text
    sheet['A1'].font = Font(size=20, bold=True, color=BLUE)


def header(sheet, row, columns):
    for index, text in enumerate(columns, 1):
        cell = sheet.cell(row, index, text)
        cell.font = Font(bold=True, color='FFFFFF')
        cell.fill = PatternFill('solid', fgColor=BLUE)
        cell.alignment = Alignment(wrap_text=True, vertical='center')
    sheet.row_dimensions[row].height = 32
    sheet.freeze_panes = sheet.cell(row + 1, 1)


def widths(sheet, values):
    for index, width in enumerate(values):
        sheet.column_dimensions['ABCDEFGHI'[index]].width = width


def company_car(sheet, t):
    heading(sheet, t['title'])
    for offset, (label, value) in enumerate(zip(t['fields'], t['sample'])):
        sheet.cell(3 + offset, 1, label).font = Font(bold=True)
        cell = sheet.cell(3 + offset, 3, value)
        cell.fill = PatternFill('solid', fgColor=YELLOW)
        cell.alignment = Alignment(horizontal='left')
        if offset in (2, 3):
            cell.number_format = t['date_format']
    first = 11
    kind, km, detour = (f'{c}{first}:{c}{LAST_ROW}' for c in 'GDI')
    business, private = t['kinds']
    totals = [
        (t['private_total'], f'=SUMIF({kind},"{private}",{km})+SUM({detour})'),
        (t['private_left'], '=500-G3'),
        (t['business_total'], f'=SUMIF({kind},"{business}",{km})-SUM({detour})'),
    ]
    for offset, (label, formula) in enumerate(totals):
        sheet.cell(3 + offset, 5, label).font = Font(bold=True)
        cell = sheet.cell(3 + offset, 7, formula)
        cell.font = Font(bold=True, size=14)
        cell.number_format = '#,##0'
    sheet.conditional_formatting.add('G4', CellIsRule(operator='lessThan', formula=['0'], font=Font(color='C00000', bold=True)))
    sheet['A9'] = t['note']
    header(sheet, first - 1, t['columns'])
    samples = [
        (date(2027, 1, 4), 41232, 'Lindelaan 12, Utrecht', 'Havenstraat 8, Ede', business),
        (date(2027, 1, 4), 41264, 'Havenstraat 8, Ede', 'Lindelaan 12, Utrecht', business),
        (date(2027, 1, 5), 41270, None, None, private),
    ]
    for row in range(first, LAST_ROW + 1):
        previous = '$C$7' if row == first else f'C{row - 1}'
        sheet.cell(row, 2, f'=IF(C{row}="","",{previous})').number_format = '#,##0'
        sheet.cell(row, 4, f'=IF(C{row}="","",C{row}-B{row})').number_format = '#,##0'
        sheet.cell(row, 1).number_format = t['date_format']
        sheet.cell(row, 3).number_format = '#,##0'
        if row - first < len(samples):
            day, end, origin, destination, trip_kind = samples[row - first]
            for column, value in ((1, day), (3, end), (5, origin), (6, destination), (7, trip_kind)):
                sheet.cell(row, column, value)
            for column in range(1, 10):
                sheet.cell(row, column).fill = PatternFill('solid', fgColor='F4F4F2')
    choice = DataValidation(type='list', formula1=f'"{business},{private}"', allow_blank=True)
    sheet.add_data_validation(choice)
    choice.add(kind)
    widths(sheet, [14, 13, 16, 12, 28, 28, 13, 20, 16])


def claiming(sheet, t):
    heading(sheet, t['claim_title'])
    first = 11
    settings = [(t['rate'], 0.25, '€ 0.00'), (t['limit'], None, '0')]
    for offset, (label, value, number_format) in enumerate(settings):
        sheet.cell(3 + offset, 1, label).font = Font(bold=True)
        cell = sheet.cell(3 + offset, 4, value)
        cell.fill = PatternFill('solid', fgColor=YELLOW)
        cell.number_format = number_format
    totals = [
        (t['claimable'], f'=SUM(F{first}:F{LAST_ROW})', '€ #,##0.00'),
        (t['driven'], f'=SUM(D{first}:D{LAST_ROW})', '#,##0.0'),
        (t['left'], '=MAX(0,D6*0.25-D5)', '€ #,##0.00'),
    ]
    for offset, (label, formula, number_format) in enumerate(totals):
        sheet.cell(5 + offset, 1, label).font = Font(bold=True)
        cell = sheet.cell(5 + offset, 4, formula)
        cell.font = Font(bold=True, size=14)
        cell.number_format = number_format
    sheet['A9'] = t['note']
    header(sheet, first - 1, t['claim_columns'])
    samples = [(date(2027, 1, 5), t['home'], t['work'], 32.4), (date(2027, 1, 5), t['work'], t['home'], 32.6)]
    for row in range(first, LAST_ROW + 1):
        sheet.cell(row, 1).number_format = t['date_format']
        sheet.cell(row, 4).number_format = '0.0'
        sheet.cell(row, 5, f'=IF(D{row}="","",IF($D$4="",D{row},MIN(D{row},$D$4)))').number_format = '0.0'
        sheet.cell(row, 6, f'=IF(D{row}="","",E{row}*$D$3)').number_format = '€ #,##0.00'
        if row - first < len(samples):
            for column, value in enumerate(samples[row - first], 1):
                sheet.cell(row, column, value)
            for column in range(1, 7):
                sheet.cell(row, column).fill = PatternFill('solid', fgColor='F4F4F2')
    widths(sheet, [14, 24, 24, 14, 12, 14])


for filename, t in TEXTS.items():
    workbook = Workbook()
    company_car(workbook.active, t)
    workbook.active.title = t['car']
    claiming(workbook.create_sheet(t['claim']), t)
    for sheet in workbook:
        sheet.sheet_view.showGridLines = False
    workbook.save(f'/tmp/{filename}.xlsx')
    subprocess.run(['soffice', '--headless', '--convert-to', 'xlsx:Calc MS Excel 2007 XML', '--outdir', 'src/assets', f'/tmp/{filename}.xlsx'], check=True, capture_output=True)
