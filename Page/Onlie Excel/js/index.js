var Rows;

var Row, Col;
var excel;

function generate_table() {
    var row = $("#row").val();
    var col = $("#col").val();
    if (row != null && row.length > 0 && row > 1) {
        if (col != null && col.length > 0 && col != 0) {
            if (Row != row || Col != col) {
                row = Math.abs(row);
                col = Math.abs(col);
                var b = true;
                if (row * col > 10000) {
                    if (!confirm("数据量过大，可能会造成页面卡死，确定继续操作？")) {
                        b = false;
                    }
                }
                if (b) {
                    Row = row;
                    Col = col;
                    Rows = new Array();
                    for (var r = 0; r < row; r++) {
                        Rows[r] = new Array();
                        for (var c = 0; c < col; c++) {
                            Rows[r][c] = "";
                        }
                    }
                    table(row, col);
                    $("#btn_export").attr("disabled", false);
                    return;
                }
            } else {
                alert("请勿重复生成表格");
                $("#btn_generate").attr("disabled", true);
                return false;
            }
        } else {
            alert("请输入列数，且列数不能为0");
            return false;
        }
    } else {
        alert("请输入行数，且行数大于1");
        return false;
    }
    row = Math.abs(row);
    col = Math.abs(col);

}
//生成表格
function table(row, col) {
    var table = $("#main_table");
    var html = "";
    table.html(html);
    for (var r = 0; r < row; r++) {

        if (r == 0) {
            html += '<thead><tr>'
        } else {
            html += '<tr>'
        }

        for (var c = 0; c < col; c++) {
            if (r == 0) {
                html += '<td class="t_' + r + '_' + c + '" ondblclick="update_date(\'t_' + r + '_' + c + '\')" onmouseover="this.style.backgroundColor=\'#FEDDD3\';" onmouseout="this.style.backgroundColor=\'\';" title="双击修改">' +
                    '标题' + (c + 1) + '</td>'
                Rows[r][c] = '标题' + (c + 1);
            } else {
                html += '<td class="t_' + r + '_' + c + '" ondblclick="update_date(\'t_' + r + '_' + c + '\')" onmouseover="this.style.backgroundColor=\'#FEDDD3\';" onmouseout="this.style.backgroundColor=\'\';" title="双击修改">' +
                    '(' + r + ',' + (c + 1) + ')</td>'
                Rows[r][c] = '(' + r + ',' + (c + 1) + ')';
            }
            if (r == 0 && c == col - 1) {
                html += '</tr></thead><tbody>'
            } else if (c == col - 1) {
                html += '</tr>'
            }
        }
        if (r == row - 1) {
            html += '</tbody>'
        }
    }
    table.html(html);
    $("#tips").show();
}

//导出表格
function export_table() {
    if (Row > 1 && Col > 0) {
        var date = Date.now()
        var name = "星曦向荣表格生成_" + date;
        excel = new ExcelGen({
            "src_id": "main_table",
            "show_header": true,
            "author": "星曦向荣",
            "file_name": name + ".xlsx"
        });
        excel.generate();
    } else {
        alert("请先生成表格！");
        $("#btn_export").attr("disabled", true);
    }
}
//输入框改变监听
function input_change() {
    $("#btn_generate").attr("disabled", false);
}

function update_date(className) {
    var spilt = className.split("_");
    if (spilt.length == 3) {
        var row = spilt[1];
        var col = spilt[2];
        var person = prompt("请输入单元格内容", $("." + className).text());
        if (person != null && person != "" && person.length > 0) {
            $("." + className).text(person);
            Rows[row][col] = person;
        }
    } else {
        alert("错误class名：" + className)
    }
}