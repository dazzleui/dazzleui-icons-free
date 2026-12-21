const {createElement}=require("react");
const {LinearDevicesModemAlt2}=require("../icons/LinearDevicesModemAlt2.cjs");
const styles={linear:LinearDevicesModemAlt2};
function ModemAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ModemAlt2=ModemAlt2;
