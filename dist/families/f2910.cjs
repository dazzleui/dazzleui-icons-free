const {createElement}=require("react");
const {LinearMapsLifeRing}=require("../icons/LinearMapsLifeRing.cjs");
const styles={linear:LinearMapsLifeRing};
function LifeRing({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LifeRing=LifeRing;
