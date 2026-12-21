const {createElement}=require("react");
const {LinearCodingBrowser}=require("../icons/LinearCodingBrowser.cjs");
const styles={linear:LinearCodingBrowser};
function Browser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Browser=Browser;
