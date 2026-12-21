const {createElement}=require("react");
const {LinearDevicesModemAlt1}=require("../icons/LinearDevicesModemAlt1.cjs");
const styles={linear:LinearDevicesModemAlt1};
function ModemAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ModemAlt1=ModemAlt1;
