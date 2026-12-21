const {createElement}=require("react");
const {LinearBuildingsHouseLine}=require("../icons/LinearBuildingsHouseLine.cjs");
const styles={linear:LinearBuildingsHouseLine};
function HouseLine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseLine=HouseLine;
