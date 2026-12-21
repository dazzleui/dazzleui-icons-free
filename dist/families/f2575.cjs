const {createElement}=require("react");
const {LinearEnergyBluetoothOn}=require("../icons/LinearEnergyBluetoothOn.cjs");
const styles={linear:LinearEnergyBluetoothOn};
function BluetoothOn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BluetoothOn=BluetoothOn;
