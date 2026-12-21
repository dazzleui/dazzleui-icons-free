const {createElement}=require("react");
const {LinearBuildingsFarm}=require("../icons/LinearBuildingsFarm.cjs");
const styles={linear:LinearBuildingsFarm};
function Farm({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Farm=Farm;
