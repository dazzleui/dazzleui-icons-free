const {createElement}=require("react");
const {LinearBuildingsHouseMedical}=require("../icons/LinearBuildingsHouseMedical.cjs");
const styles={linear:LinearBuildingsHouseMedical};
function HouseMedical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseMedical=HouseMedical;
