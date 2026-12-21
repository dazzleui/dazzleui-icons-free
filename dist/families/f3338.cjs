const {createElement}=require("react");
const {LinearTimeBellAlt}=require("../icons/LinearTimeBellAlt.cjs");
const styles={linear:LinearTimeBellAlt};
function BellAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BellAlt=BellAlt;
