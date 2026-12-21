const {createElement}=require("react");
const {LinearDevicesModemAlt}=require("../icons/LinearDevicesModemAlt.cjs");
const styles={linear:LinearDevicesModemAlt};
function ModemAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ModemAlt=ModemAlt;
