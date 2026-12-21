const {createElement}=require("react");
const {LinearEnergyCirclePlug}=require("../icons/LinearEnergyCirclePlug.cjs");
const styles={linear:LinearEnergyCirclePlug};
function CirclePlug({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CirclePlug=CirclePlug;
