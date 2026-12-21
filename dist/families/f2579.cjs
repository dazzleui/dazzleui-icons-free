const {createElement}=require("react");
const {LinearEnergyCircleBolt}=require("../icons/LinearEnergyCircleBolt.cjs");
const styles={linear:LinearEnergyCircleBolt};
function CircleBolt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleBolt=CircleBolt;
