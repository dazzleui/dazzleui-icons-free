const {createElement}=require("react");
const {LinearBuildingsFence}=require("../icons/LinearBuildingsFence.cjs");
const styles={linear:LinearBuildingsFence};
function Fence({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Fence=Fence;
