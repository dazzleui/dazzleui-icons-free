const {createElement}=require("react");
const {LinearDevicesModem}=require("../icons/LinearDevicesModem.cjs");
const styles={linear:LinearDevicesModem};
function Modem({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Modem=Modem;
