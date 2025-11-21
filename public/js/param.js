const pp = [
    [
      "default",
      "scoped",
      "range",
      "description",
      "suggest",
      "set_command"
    ],
    [
      "tcp_syncookies",
      1,
      "系统级",
      "0-1",
      "是否打开SYN Cookie功能，该功能可以防止部分SYN攻击",
      "trial.suggest_categorical('tcp_syncookies', [0, 1])",
      "sysctl -w net.ipv4.tcp_syncookies={value}"
    ],
    [
      "ip_local_port_range",
      32768,
      "系统级",
      "1024-65535",
      "可用端口的范围",
      "trial.suggest_int('ip_local_port_range_start', 1024, 65535), trial.suggest_int('ip_local_port_range_end', 1024, 65535)",
      "sysctl -w net.ipv4.ip_local_port_range={value}"
    ],
    [
      "tcp_fin_timeout",
      60,
      "系统级",
      "0-300",
      "TCP FIN 等待超时时间，以秒为单位",
      "trial.suggest_int('tcp_fin_timeout', 0, 300)",
      "sysctl -w net.ipv4.tcp_fin_timeout={value}"
    ],
    [
      "tcp_timestamps",
      1,
      "系统级",
      "0-1",
      "是否启用TCP时间戳",
      "trial.suggest_categorical('tcp_timestamps', [0, 1])",
      "sysctl -w net.ipv4.tcp_timestamps={value}"
    ],
    [
      "tcp_tw_recycle",
      0,
      "系统级",
      "0-1",
      "是否启用TIME-WAIT快速回收，建议不要开启，可能导致NAT下的连接异常",
      "trial.suggest_categorical('tcp_tw_recycle', [0, 1])",
      "sysctl -w net.ipv4.tcp_tw_recycle={value}"
    ],
    [
      "tcp_tw_reuse",
      0,
      "系统级",
      "0-1",
      "是否允许TIME-WAIT sockets的复用，作为客户端时可以启用",
      "trial.suggest_categorical('tcp_tw_reuse', [0, 1])",
      "sysctl -w net.ipv4.tcp_tw_reuse={value}"
    ],
    [
      "tcp_max_tw_buckets",
      262144,
      "系统级",
      "0-1048576",
      "TIME-WAIT sockets的最大数量，超过此值时旧的连接将被清除",
      "trial.suggest_int('tcp_max_tw_buckets', 0, 1048576)",
      "sysctl -w net.ipv4.tcp_max_tw_buckets={value}"
    ],
    [
      "tcp_max_orphans",
      16384,
      "系统级",
      "0-1048576",
      "系统允许的最大孤儿TCP sockets数，超出此值时，将主动丢弃连接",
      "trial.suggest_int('tcp_max_orphans', 0, 1048576)",
      "sysctl -w net.ipv4.tcp_max_orphans={value}"
    ],
    [
      "tcp_max_syn_backlog",
      128,
      "系统级",
      "0-1048576",
      "半连接队列的最大长度，用于保存还未收到最终ACK的SYN连接",
      "trial.suggest_int('tcp_max_syn_backlog', 0, 1048576)",
      "sysctl -w net.ipv4.tcp_max_syn_backlog={value}"
    ],
    [
      "tcp_keepalive_intvl",
      75,
      "系统级",
      "0-600",
      "两次TCP keepalive探测间的间隔时间，以秒为单位",
      "trial.suggest_int('tcp_keepalive_intvl', 0, 600)",
      "sysctl -w net.ipv4.tcp_keepalive_intvl={value}"
    ],
    [
      "tcp_keepalive_probes",
      9,
      "系统级",
      "0-20",
      "TCP连接在被认为已经断开之前，最多发送多少次探测包",
      "trial.suggest_int('tcp_keepalive_probes', 0, 20)",
      "sysctl -w net.ipv4.tcp_keepalive_probes={value}"
    ],
    [
      "tcp_keepalive_time",
      7200,
      "系统级",
      "0-86400",
      "TCP连接在多长时间内没有数据传输时开始发送keepalive探测包",
      "trial.suggest_int('tcp_keepalive_time', 0, 86400)",
      "sysctl -w net.ipv4.tcp_keepalive_time={value}"
    ],
    [
      "nf_conntrack_tcp_timeout_established",
      432000,
      "系统级",
      "0-864000",
      "设置 conntrack tcp 状态的超时时间",
      "trial.suggest_int('nf_conntrack_tcp_timeout_established', 0, 864000)",
      "sysctl -w net.netfilter.nf_conntrack_tcp_timeout_established={value}"
    ],
    [
      "nf_conntrack_max",
      65535,
      "系统级",
      "0-1000000",
      "设置 conntrack 的上限",
      "trial.suggest_int('nf_conntrack_max', 0, 1000000)",
      "sysctl -w net.netfilter.nf_conntrack_max={value}"
    ],
    [
      "netdev_max_backlog",
      1000,
      "系统级",
      "0-1000000",
      "网卡设备将请求放入队列的长度",
      "trial.suggest_int('netdev_max_backlog', 0, 1000000)",
      "sysctl -w net.core.netdev_max_backlog={value}"
    ],
    [
      "somaxconn",
      128,
      "系统级",
      "0-65535",
      "已经成功建立连接的套接字将要进入队列的长度",
      "trial.suggest_int('somaxconn', 0, 65535)",
      "sysctl -w net.core.somaxconn={value}"
    ],
    [
      "rmem_default",
      212992,
      "系统级",
      "4096-8388608",
      "默认的TCP数据接收窗口大小（字节）",
      "trial.suggest_int('rmem_default', 4096, 8388608)",
      "sysctl -w net.core.rmem_default={value}"
    ],
    [
      "wmem_default",
      212992,
      "系统级",
      "4096-8388608",
      "默认的TCP数据发送窗口大小（字节）",
      "trial.suggest_int('wmem_default', 4096, 8388608)",
      "sysctl -w net.core.wmem_default={value}"
    ],
    [
      "rmem_max",
      212992,
      "系统级",
      "4096-16777216",
      "最大的TCP数据接收窗口大小（字节）",
      "trial.suggest_int('rmem_max', 4096, 16777216)",
      "sysctl -w net.core.rmem_max={value}"
    ],
    [
      "wmem_max",
      212992,
      "系统级",
      "4096-16777216",
      "最大的TCP数据发送窗口大小（字节）",
      "trial.suggest_int('wmem_max', 4096, 16777216)",
      "sysctl -w net.core.wmem_max={value}"
    ],
    [
      "tcp_mem",
      94389,
      "系统级",
      "4096-1000000000",
      "内存使用的下限、警戒值、上限",
      "trial.suggest_int('tcp_mem_low', 4096, 1000000000), trial.suggest_int('tcp_mem_pressure', 4096, 1000000000), trial.suggest_int('tcp_mem_high', 4096, 1000000000)",
      "sysctl -w net.ipv4.tcp_mem=\"{value}\""
    ],
    [
      "tcp_rmem",
      4096,
      "系统级",
      "4096-16777216",
      "socket接收缓冲区内存使用的下限、警戒值、上限",
      "trial.suggest_int('tcp_rmem_min', 4096, 16777216), trial.suggest_int('tcp_rmem_default', 4096, 16777216), trial.suggest_int('tcp_rmem_max', 4096, 16777216)",
      "sysctl -w net.ipv4.tcp_rmem=\"{value}\""
    ],
    [
      "tcp_wmem",
      4096,
      "系统级",
      "4096-16777216",
      "socket发送缓冲区内存使用的下限、警戒值、上限",
      "trial.suggest_int('tcp_wmem_min', 4096, 16777216), trial.suggest_int('tcp_wmem_default', 4096, 16777216), trial.suggest_int('tcp_wmem_max', 4096, 16777216)",
      "sysctl -w net.ipv4.tcp_wmem=\"{value}\""
    ],
    [
      "tcp_retries2",
      15,
      "系统级",
      "0-15",
      "决定内核放弃重发数据包前发送SYN的次数",
      "trial.suggest_int('tcp_retries2', 0, 15)",
      "sysctl -w net.ipv4.tcp_retries2={value}"
    ],
    [
      "tcp_syn_retries",
      5,
      "系统级",
      "0-15",
      "决定内核放弃连接前发送SYN数据包的次数",
      "trial.suggest_int('tcp_syn_retries', 0, 15)",
      "sysctl -w net.ipv4.tcp_syn_retries={value}"
    ],
    [
      "tcp_synack_retries",
      5,
      "系统级",
      "0-15",
      "决定内核放弃连接前重发SYN+ACK包的次数",
      "trial.suggest_int('tcp_synack_retries', 0, 15)",
      "sysctl -w net.ipv4.tcp_synack_retries={value}"
    ],
    [
      "tcp_max_orphan_retries",
      0,
      "系统级",
      "0-10",
      "决定内核放弃重发数据包前发送SYN的次数",
      "trial.suggest_int('tcp_max_orphan_retries', 0, 10)",
      "sysctl -w net.ipv4.tcp_max_orphan_retries={value}"
    ],
    [
      "tcp_orphan_retries",
      0,
      "系统级",
      "0-10",
      "决定内核放弃重发数据包前发送SYN的次数",
      "trial.suggest_int('tcp_orphan_retries', 0, 10)",
      "sysctl -w net.ipv4.tcp_orphan_retries={value}"
    ],
    [
      "tcp_abort_on_overflow",
      0,
      "系统级",
      "0-1",
      "在accept队列满时立即回复RST，默认为0",
      "trial.suggest_categorical('tcp_abort_on_overflow', [0, 1])",
      "sysctl -w net.ipv4.tcp_abort_on_overflow={value}"
    ],
    [
      "tcp_sack",
      1,
      "系统级",
      "0-1",
      "是否启用选择性确认(SACK)",
      "trial.suggest_categorical('tcp_sack', [0, 1])",
      "sysctl -w net.ipv4.tcp_sack={value}"
    ],
    [
      "tcp_fack",
      1,
      "系统级",
      "0-1",
      "是否启用Forward ACK(FACK)",
      "trial.suggest_categorical('tcp_fack', [0, 1])",
      "sysctl -w net.ipv4.tcp_fack={value}"
    ],
    [
      "tcp_window_scaling",
      1,
      "系统级",
      "0-1",
      "是否启用TCP窗口缩放(TCP Window Scaling)",
      "trial.suggest_categorical('tcp_window_scaling', [0, 1])",
      "sysctl -w net.ipv4.tcp_window_scaling={value}"
    ],
    [
      "tcp_ecn",
      0,
      "系统级",
      "0-1",
      "是否启用TCP显式拥塞通知(Explicit Congestion Notification)",
      "trial.suggest_categorical('tcp_ecn', [0, 1])",
      "sysctl -w net.ipv4.tcp_ecn={value}"
    ],
    [
      "tcp_dsack",
      1,
      "系统级",
      "0-1",
      "是否启用TCP双SACK(TCP Duplicate SACK)",
      "trial.suggest_categorical('tcp_dsack', [0, 1])",
      "sysctl -w net.ipv4.tcp_dsack={value}"
    ],
    [
      "tcp_reordering",
      3,
      "系统级",
      "0-100",
      "最大容忍的乱序包个数",
      "trial.suggest_int('tcp_reordering', 0, 100)",
      "sysctl -w net.ipv4.tcp_reordering={value}"
    ],
    [
      "tcp_retrans_collapse",
      1,
      "系统级",
      "0-1",
      "是否合并分段重传",
      "trial.suggest_categorical('tcp_retrans_collapse', [0, 1])",
      "sysctl -w net.ipv4.tcp_retrans_collapse={value}"
    ],
    [
      "tcp_congestion_control",
      "cubic",
      "系统级",
      "bbr,cubic,highspeed,htcp,hybla,illinois,lp,pacing,scalable,vegas,veno,westwood,yeah",
      "指定拥塞控制算法",
      "trial.suggest_categorical('tcp_congestion_control', ['bbr', 'cubic', 'highspeed', 'htcp', 'hybla', 'illinois', 'lp', 'pacing', 'scalable', 'vegas', 'veno', 'westwood', 'yeah'])",
      "sysctl -w net.ipv4.tcp_congestion_control={value}"
    ],
    [
      "tcp_fastopen",
      1,
      "系统级",
      "0-2",
      "是否启用TCP Fast Open，0为关闭，1为客户端开启，2为客户端和服务端都开启",
      "trial.suggest_categorical('tcp_fastopen', [0, 1, 2])",
      "sysctl -w net.ipv4.tcp_fastopen={value}"
    ],
    [
      "tcp_notsent_lowat",
      -1,
      "系统级",
      "-1-4294967295",
      "决定socket写缓存未发送数据的低水位线，-1表示无效",
      "trial.suggest_int('tcp_notsent_lowat', -1, 4294967295)",
      "sysctl -w net.ipv4.tcp_notsent_lowat={value}"
    ],
    [
      "tcp_mtu_probing",
      0,
      "系统级",
      "0-2",
      "是否开启MTU探测，0为关闭，1为开启仅生效于外网，2为对所有连接开启",
      "trial.suggest_categorical('tcp_mtu_probing', [0, 1, 2])",
      "sysctl -w net.ipv4.tcp_mtu_probing={value}"
    ]
  ];
  export default pp;
    