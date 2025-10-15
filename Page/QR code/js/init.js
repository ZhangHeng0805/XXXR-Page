var qrcode;
var artqrcode;

// 样式一
function createQR1(text, width) {

    //配置说明 https://github.com/ushelp/EasyQRCodeJS
    // console.log('样式一')
    var options = {
        text: text,
        width: width,
        height: width,
        colorDark: "#000", //暗部颜色
        colorLight: "#fff", //亮部颜色
        // correctLevel: QRCode.CorrectLevel.H, // L, M, Q, H
        // ====== Logo
        logo: "img/背景1.jpg", // 相对地址,相对于 `easy.qrcode.min.js` 
        logoWidth: width / 5, // 固定 logo 宽度。默认为 `width/3.5` 
        logoHeight: width / 5, // 固定徽标高度。默认为 `heigth/3.5` 
        // ====== 背景 
        backgroundImage: 'img/背景1.jpg', // 背景图片
        backgroundImageAlpha: 1, // 背景图片透明度，0到 1. 默认为 1. 
        autoColor: true, // 自动颜色调整（用于数据块）
        // ====== 标题
        // title: '这是标题', // 标题内容 
        titleFont: 'bold 18px 宋体',
        titleBackgroundColor: "#fff", // 背景颜色。默认为 "#fff" 
        titleHeight: 65, //高度，包括 subTitle。默认为 0 
        // ====== 副标题
        // subTitle: '这是副标题',
        // ====== 位置颜色
        PO: '#e1622f', // 全局位置外部颜色。如果未设置，默认为 `colorDark`
        PI: '#aa5b71', // 全局位置内部颜色。如果未设置，默认为 `colorDark` 
        PO_TL: '', // 位置外部颜色 - 左上
        PI_TL: '', // 位置内部颜色 - 左上
        PO_TR: '', // 位置外部颜色 - 右上
        PI_TR: '', // 位置内部颜色 - 右上
        PO_BL: '', // 位置外部颜色 -左下
        PI_BL: '', // 位置内部颜色 - 左下
        AO: '#00688B', // 对齐外部。如果没有设置，默认为 `colorDark` 
        AI: '#90EE90', // Alignment Inner. 如果未设置，默认为 `colorDark`
    };
    clear_qr();
    // 创建二维码对象
    qrcode = new QRCode(document.getElementById("qrcode"), options);
    $('.loader').hide();
}
// 样式二
function createQR2(text, width) {

    var options = {
        text: text,
        width: width,
        height: width,
        colorDark: "#000000", //暗部颜色
        colorLight: "#ffffff", //亮部颜色
        // correctLevel: QRCode.CorrectLevel.H, // L, M, Q, H
    }
    clear_qr();
    // 创建二维码对象
    qrcode = new QRCode(document.getElementById("qrcode"), options);
    // console.log('样式二')
    $('.loader').hide();
}
// 样式三
function createQR3(text, width) {
    var options = {
        text: text,
        width: width,
        height: width,
        codeWidth: width * 0.9,
        codeHeight: width * 0.9,
        top: width * 0.05,
        left: width * 0.05,
        materials: {
            // border: "./materials/electron/border.png",
            eye: "img/eye.png",
            row4: "img/row4.png",
            col4: "img/col3.png",
            row2col3: "img/row2col3.png",
            row3col2: "img/row3col2.png",
            col3: ["img/col3.png", "img/col3_2.png"],
            row2col2: "img/row2col2.png",
            corner: "img/corner.png",
            row2: ["img/row2.png", "img/row2_2.png"],
            col2: "img/col2.png",
            single: ["img/single.png", "img/single_2.png"],
        }
    }
    clear_qr();
    /**
     * when the artqrcode loaded, run this function
     */
    function callBack(status) {
        console.log(status); // [loaded|success]
    }
    artqrcode = new QRCode(document.getElementById("qrcode"), options, callBack);
    $('.loader').hide();
}

function check_js(index) {
    $('#qrcode_js').html('');
    switch (index) {
        case '1': //普通二维码
            $('#qrcode_js').html('<script src="js/easy.qrcode.js"></script>');
            break;
        case '2': //艺术二维码
            $('#qrcode_js').html('<script src="js/artqrcode.js"></script>');
            break;
    }
    // console.log(index);
}

function generate() {
    $('.loader').show();
    var text = $("#input").val();
    if (text.length > 0) {
        width = $('.container').width();
        var sty = $('#style_select').val()
            // console.log(sty);
        switch (sty) {
            case '1':
                check_js('1');
                createQR1(text, width);
                break;
            case '2':
                check_js('1');
                createQR2(text, width);
                break;
            case '3':
                check_js('2');
                createQR3(text, width);
                break;
            default:
                check_js('1');
                createQR2(text, width);
                break;
        }

    } else {
        alert("请输入二维码内容");
    }
}

function clear_qr() {
    if (qrcode != null) {
        qrcode.clear();
    }
    if ($('canvas') != null) {
        $('#qrcode').html('');
    }
    // $('.loader').hide();
}