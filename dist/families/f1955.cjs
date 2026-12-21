const {createElement}=require("react");
const {LinearBuildingsHouseCrack}=require("../icons/LinearBuildingsHouseCrack.cjs");
const styles={linear:LinearBuildingsHouseCrack};
function HouseCrack({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseCrack=HouseCrack;
