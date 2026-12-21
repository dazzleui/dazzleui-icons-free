const {createElement}=require("react");
const {LinearBuildingsHouseLockAlt}=require("../icons/LinearBuildingsHouseLockAlt.cjs");
const styles={linear:LinearBuildingsHouseLockAlt};
function HouseLockAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseLockAlt=HouseLockAlt;
