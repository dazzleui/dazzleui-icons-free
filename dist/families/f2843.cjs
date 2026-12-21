const {createElement}=require("react");
const {LinearHalloweenSpiderWidow}=require("../icons/LinearHalloweenSpiderWidow.cjs");
const styles={linear:LinearHalloweenSpiderWidow};
function SpiderWidow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SpiderWidow=SpiderWidow;
