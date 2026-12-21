const {createElement}=require("react");
const {LinearBuildingsGarageOpen}=require("../icons/LinearBuildingsGarageOpen.cjs");
const styles={linear:LinearBuildingsGarageOpen};
function GarageOpen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.GarageOpen=GarageOpen;
