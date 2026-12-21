const {createElement}=require("react");
const {LinearHalloweenWand}=require("../icons/LinearHalloweenWand.cjs");
const styles={linear:LinearHalloweenWand};
function Wand({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Wand=Wand;
