const {createElement}=require("react");
const {LinearAlertSkullCrossbones}=require("../icons/LinearAlertSkullCrossbones.cjs");
const styles={linear:LinearAlertSkullCrossbones};
function SkullCrossbones({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SkullCrossbones=SkullCrossbones;
