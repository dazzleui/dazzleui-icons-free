const {createElement}=require("react");
const {LinearBuildingsTent}=require("../icons/LinearBuildingsTent.cjs");
const styles={linear:LinearBuildingsTent};
function Tent({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Tent=Tent;
