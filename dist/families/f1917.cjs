const {createElement}=require("react");
const {LinearBuildingsBridgeSuspension}=require("../icons/LinearBuildingsBridgeSuspension.cjs");
const styles={linear:LinearBuildingsBridgeSuspension};
function BridgeSuspension({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BridgeSuspension=BridgeSuspension;
