const {createElement}=require("react");
const {LinearBuildingsOilWell}=require("../icons/LinearBuildingsOilWell.cjs");
const styles={linear:LinearBuildingsOilWell};
function OilWell({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.OilWell=OilWell;
