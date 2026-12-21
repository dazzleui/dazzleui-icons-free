const {createElement}=require("react");
const {LinearEnergyBluetoothSlash}=require("../icons/LinearEnergyBluetoothSlash.cjs");
const styles={linear:LinearEnergyBluetoothSlash};
function BluetoothSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BluetoothSlash=BluetoothSlash;
