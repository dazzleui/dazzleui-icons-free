const {createElement}=require("react");
const {LinearHalloweenHalloweenDecorations}=require("../icons/LinearHalloweenHalloweenDecorations.cjs");
const styles={linear:LinearHalloweenHalloweenDecorations};
function HalloweenDecorations({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HalloweenDecorations=HalloweenDecorations;
