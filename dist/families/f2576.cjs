const {createElement}=require("react");
const {LinearEnergyBluetoothSignal}=require("../icons/LinearEnergyBluetoothSignal.cjs");
const styles={linear:LinearEnergyBluetoothSignal};
function BluetoothSignal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BluetoothSignal=BluetoothSignal;
