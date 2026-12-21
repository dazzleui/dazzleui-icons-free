const {createElement}=require("react");
const {LinearTextFormattingHeading}=require("../icons/LinearTextFormattingHeading.cjs");
const styles={linear:LinearTextFormattingHeading};
function Heading({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Heading=Heading;
