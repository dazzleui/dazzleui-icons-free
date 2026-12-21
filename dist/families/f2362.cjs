const {createElement}=require("react");
const {LinearDevicesModemAlt3}=require("../icons/LinearDevicesModemAlt3.cjs");
const styles={linear:LinearDevicesModemAlt3};
function ModemAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ModemAlt3=ModemAlt3;
