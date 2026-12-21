const {createElement}=require("react");
const {LinearHalloweenCoffin}=require("../icons/LinearHalloweenCoffin.cjs");
const styles={linear:LinearHalloweenCoffin};
function Coffin({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Coffin=Coffin;
