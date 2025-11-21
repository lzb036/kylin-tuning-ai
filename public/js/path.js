//用于管理项目中用到的所有请求路径

//基本路径
const head='/api/v1'

//模块路径

//基础模块
const base='/base'
//用户模块
//const user='/user'
//角色模块
const role='/role'
//菜单模块
const menu='/menu'
//API模块
const api='/api'
//压测模块
const benchmark='/benchmark'
//ai模块
const ai='/ai'
//配置文件模块
const config='/config'
//数据库模块
const database='/database'
//数据库调优模块
const database_tune='/database_tune'
//内核调优模块
const kernel_tune='/kernel_tune'

//整合
const path={
    //基础模块
    base_path:{
        //登录并获取token
        ACCESS_TOKEN:head+base+'/access_token',
        //查看用户信息
        USERINFO:head+base+'/userinfo',
        //查看用户菜单
        USERMENU:head.base+'/usermenu',
        //查看用户API
        USERAPI:head+base+'/userapi',
        //更新用户密码
        UPDATE_PASSWORD:head+base+'/update_password'
    },
    //角色模块
    role_path:{
        //查看角色列表
        LIST:head+role+'/list',
        //查看角色
        GET:head+role+'/get',
        //创建角色
        CREATE:head+role+'/create',
        //更新角色
        UPDATE:head+role+'/update',
        //删除角色
        DELETE:head+role+'/delete',
        //查看角色权限
        AUTHORIZED_GET:head+role+'/authorized',
        //更新角色权限
        AUTHORIZED_POST:head+role+'/authorized',
    },
    //菜单模块
    menu_path:{
        //查看菜单列表
        LIST:head+menu+'/list',
        //查看菜单
        GET:head+menu+'/get',
        //创建菜单
        CREATE:head+menu+'/create',
        //更新菜单
        UPDATE:head+menu+'/update',
        //删除菜单
        DELETE:head+menu+'/delete'
    },
    //API模块
    api_path:{
        //查看API列表
        LIST:head+api+'/list',
        //查看API
        GET:head+api+'/get',
        //创建API
        CREATE:head+api+'/create',
        //更新API
        UPDATE:head+api+'/update',
        //删除API
        DELETE:head+api+'/delete',
        //刷新API列表
        REFRESH:head+api+'/refresh'
    },
    //压测模块
    benchmark_path:{
        //启动数据压测
        START_BENCHMARK:head+benchmark+'/start-benchmark',
        //查看压测信息
        BENCHMARK_INFO:head+benchmark+'/benchmark-info',
        //启动压测CPU
        BENCHMARK_CPU:head+benchmark+'/start-benchmark-cpu',
        //启动压测内存
        BENCHMARK_MEM:head+benchmark+'/start-benchmark-mem',
        //启动压测硬盘
        START_BENCHMARK_FIO:head+benchmark+'/start-benchmark-fio',
        //启动压测集群
        START_BENCHMARK_RADOS:head+benchmark+'/start-benchmark-rados',
        //查看火焰图
        BENCHMARK_SVG:head+benchmark+'/benchmark-svg'
    },
    //AI模块
    ai_path:{
        //获取ai提示优化信息
        AI_INFO:head+ai+'/ai-info',
        //获取ai提示优化信息
        AI_INFO_FLAME:head+ai+'/ai-info-flame'
    },
    //配置文件模块
    config_path:{
        // 获取dm.ini文件信息
        DM_INFO: head + config + '/dm-info',
        // 获取props.dm文件信息
        PROPS_INFO: head + config + '/props-info',
        // 更新props文件
        UPDATE_PROPS: head + config + '/update-props',
        // 更新dm.ini文件
        UPDATE_DM: head + config + '/update-dm',
        // 备份还原文件
        BACKUP_RESTORE: head + config + '/backup-restore',
        // 更新配置文件
        UPDATE_CONFIG: head + config + '/update-config',
        // 获取配置文件信息
        GET_CONFIG: head + config + '/get-config',
        // 获取指定文件夹下所有JSON文件的数据
        JSON_DATA: head + config + '/json-data',
        // 获取所有子文件夹名称
        FOLDERS: head + config + '/folders',
        // 获取服务器信息
        SERVER_INFO: head + config + '/server-info',
        // 测试SSH连接
        TEST_SSH: head + config + '/test-ssh',
        // 查看依赖安装情况
        DEPENDENCY_CHECK: head + config + '/dependency-check',
        // 安装软件依赖
        INSTALL_DEPENDENCIES: head + config + '/install-dependencies',
        // 获取国际版地址和登录信息
        URL_COOKIES: head + config + '/url-cokies'
    },
    //数据库模块
    database_path: {
        // 重启数据库
        RESTART_DATABASE: head + database + '/restart-database',
        
        // 关闭数据库
        STOP_DATABASE: head + database + '/stop-database',
        
        // 启动数据库
        START_DATABASE: head + database + '/start-database',
        
        // 检查数据库运行状态
        DB_STATUS: head + database + '/db-status',
        
        // 获取数据库运行数据
        GET_DATABASE_STATS: head + database + '/get-database-stats'
    },    
    //数据库调优模块
    database_adjust_path: {
        // 处理并传递参数
        PROCESS_PARAMS: head + database_tune + '/process-params',
        
        // 获取所有参数名
        GET_PARAM_NAMES: head + database_tune + '/get-param-names',
        
        // 获取超参数优化配置文件信息
        GET_COMBINED_DATA: head + database_tune + '/get-combined-data',
        
        // 控制Optuna的启动和停止
        OPTUNA_CONTROL: head + database_tune + '/optuna-control',
        
        // 查看当前运行的超参数优化任务
        OPTUNA_CURRENT_TASK: head + database_tune + '/optuna-current-task',
        
        // 查看超参数优化日志
        READ_LOG: head + database_tune + '/read-log',
        
        // 初始化一键优化并更新相关参数
        UPDATE_PARAMS: head + database_tune + '/update-params',
        
        // 启动对比以数据库优化测试
        OPTIMIZE_BENCHMARK: head + database_tune + '/optimize_benchmark',
        
        // 获取数据库优化结果
        BOOST_RESULT: head + database_tune + '/boost_result'
    },
    //内核调优模块
    kernel_tune_path: {
        // 查看超参数优化日志
        READ_LOG_KERNEL: head + kernel_tune + '/read-log-kernel',
        
        // 处理并传递参数
        PROCESS_PARAMS_KERNEL: head + kernel_tune + '/process-params-kernel',
        
        // 获取超参数优化配置文件信息
        GET_COMBINED_DATA_KERNEL: head + kernel_tune + '/get-combined-data-kernel',
        
        // 控制Optuna的启动和停止
        OPTUNA_CONTROL_KERNEL: head + kernel_tune + '/optuna-control-kernel',
        //查看当前运行的超参数优化任务
        OPTUNA_TASK_KERNEL:head+kernel_tune+'/optuna-current-task-kernel'
    }
}

export default path