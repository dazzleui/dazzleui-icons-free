const {createElement}=require("react");
const {LinearHalloweenCat}=require("../icons/LinearHalloweenCat.cjs");
const styles={linear:LinearHalloweenCat};
function Cat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Cat=Cat;
