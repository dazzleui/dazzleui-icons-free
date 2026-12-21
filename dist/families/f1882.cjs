const {createElement}=require("react");
const {LinearArrowsRepeatAlt}=require("../icons/LinearArrowsRepeatAlt.cjs");
const styles={linear:LinearArrowsRepeatAlt};
function RepeatAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RepeatAlt=RepeatAlt;
