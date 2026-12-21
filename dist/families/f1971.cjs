const {createElement}=require("react");
const {LinearBuildingsHouseTurret}=require("../icons/LinearBuildingsHouseTurret.cjs");
const styles={linear:LinearBuildingsHouseTurret};
function HouseTurret({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseTurret=HouseTurret;
