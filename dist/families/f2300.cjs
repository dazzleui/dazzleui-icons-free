const {createElement}=require("react");
const {LinearDevicesCircuit}=require("../icons/LinearDevicesCircuit.cjs");
const styles={linear:LinearDevicesCircuit};
function Circuit({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Circuit=Circuit;
