const {createElement}=require("react");
const {LinearDevicesPrinter}=require("../icons/LinearDevicesPrinter.cjs");
const styles={linear:LinearDevicesPrinter};
function Printer({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Printer=Printer;
