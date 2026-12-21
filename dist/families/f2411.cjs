const {createElement}=require("react");
const {LinearEcommerceBalloon}=require("../icons/LinearEcommerceBalloon.cjs");
const styles={linear:LinearEcommerceBalloon};
function Balloon({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Balloon=Balloon;
