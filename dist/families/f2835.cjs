const {createElement}=require("react");
const {LinearHalloweenPotion}=require("../icons/LinearHalloweenPotion.cjs");
const styles={linear:LinearHalloweenPotion};
function Potion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Potion=Potion;
