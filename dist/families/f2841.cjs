const {createElement}=require("react");
const {LinearHalloweenSkull}=require("../icons/LinearHalloweenSkull.cjs");
const styles={linear:LinearHalloweenSkull};
function Skull({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Skull=Skull;
