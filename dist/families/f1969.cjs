const {createElement}=require("react");
const {LinearBuildingsHouseSun}=require("../icons/LinearBuildingsHouseSun.cjs");
const styles={linear:LinearBuildingsHouseSun};
function HouseSun({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseSun=HouseSun;
