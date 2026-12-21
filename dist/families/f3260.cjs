const {createElement}=require("react");
const {LinearTextFormattingDialpadCircle}=require("../icons/LinearTextFormattingDialpadCircle.cjs");
const styles={linear:LinearTextFormattingDialpadCircle};
function DialpadCircle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DialpadCircle=DialpadCircle;
