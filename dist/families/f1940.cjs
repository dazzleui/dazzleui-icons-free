const {createElement}=require("react");
const {LinearBuildingsFerrisWheel}=require("../icons/LinearBuildingsFerrisWheel.cjs");
const styles={linear:LinearBuildingsFerrisWheel};
function FerrisWheel({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FerrisWheel=FerrisWheel;
