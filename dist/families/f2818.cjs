const {createElement}=require("react");
const {LinearHalloweenFrankenstein}=require("../icons/LinearHalloweenFrankenstein.cjs");
const styles={linear:LinearHalloweenFrankenstein};
function Frankenstein({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Frankenstein=Frankenstein;
