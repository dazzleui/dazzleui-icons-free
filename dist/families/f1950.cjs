const {createElement}=require("react");
const {LinearBuildingsHouseCelcius}=require("../icons/LinearBuildingsHouseCelcius.cjs");
const styles={linear:LinearBuildingsHouseCelcius};
function HouseCelcius({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseCelcius=HouseCelcius;
