const {createElement}=require("react");
const {LinearBuildingsToriiGate}=require("../icons/LinearBuildingsToriiGate.cjs");
const styles={linear:LinearBuildingsToriiGate};
function ToriiGate({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ToriiGate=ToriiGate;
