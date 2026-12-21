const {createElement}=require("react");
const {LinearDevicesPrinterAlt}=require("../icons/LinearDevicesPrinterAlt.cjs");
const styles={linear:LinearDevicesPrinterAlt};
function PrinterAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PrinterAlt=PrinterAlt;
