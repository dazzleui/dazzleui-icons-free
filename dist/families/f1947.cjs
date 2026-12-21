const {createElement}=require("react");
const {LinearBuildingsHouseBoltAlt}=require("../icons/LinearBuildingsHouseBoltAlt.cjs");
const styles={linear:LinearBuildingsHouseBoltAlt};
function HouseBoltAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseBoltAlt=HouseBoltAlt;
