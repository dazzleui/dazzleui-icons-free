const {createElement}=require("react");
const {LinearTimeBellSlash}=require("../icons/LinearTimeBellSlash.cjs");
const styles={linear:LinearTimeBellSlash};
function BellSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BellSlash=BellSlash;
