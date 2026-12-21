const {createElement}=require("react");
const {LinearSpinnersGear}=require("../icons/LinearSpinnersGear.cjs");
const styles={linear:LinearSpinnersGear};
function Gear({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Gear=Gear;
