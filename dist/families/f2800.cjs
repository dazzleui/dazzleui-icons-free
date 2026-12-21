const {createElement}=require("react");
const {LinearHalloweenBones}=require("../icons/LinearHalloweenBones.cjs");
const styles={linear:LinearHalloweenBones};
function Bones({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Bones=Bones;
