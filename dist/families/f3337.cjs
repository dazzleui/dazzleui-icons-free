const {createElement}=require("react");
const {LinearTimeBellAlt1}=require("../icons/LinearTimeBellAlt1.cjs");
const styles={linear:LinearTimeBellAlt1};
function BellAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BellAlt1=BellAlt1;
