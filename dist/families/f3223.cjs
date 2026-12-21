const {createElement}=require("react");
const {LinearSpinnersCompass}=require("../icons/LinearSpinnersCompass.cjs");
const styles={linear:LinearSpinnersCompass};
function Compass({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Compass=Compass;
