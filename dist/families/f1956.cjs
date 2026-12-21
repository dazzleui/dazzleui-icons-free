const {createElement}=require("react");
const {LinearBuildingsHouseFire}=require("../icons/LinearBuildingsHouseFire.cjs");
const styles={linear:LinearBuildingsHouseFire};
function HouseFire({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseFire=HouseFire;
