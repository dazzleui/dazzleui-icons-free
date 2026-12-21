const {createElement}=require("react");
const {LinearBuildingsTents}=require("../icons/LinearBuildingsTents.cjs");
const styles={linear:LinearBuildingsTents};
function Tents({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Tents=Tents;
