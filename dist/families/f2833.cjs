const {createElement}=require("react");
const {LinearHalloweenLollipop}=require("../icons/LinearHalloweenLollipop.cjs");
const styles={linear:LinearHalloweenLollipop};
function Lollipop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Lollipop=Lollipop;
